import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { answerChatQuestion, createChatSession, deleteChatSession, getChatSession, getChatSessions, streamChat, uploadAttachment } from '@/api/AIChat'
import { useMessageStore } from '@/stores/message'
import type { AssistantType, ChatAttachmentMeta, ChatMessage, ChatQuestion, ChatSession, StreamEvent } from '@/types/chat'

/** 本地占位会话的 id 前缀，真实 id 由后端通过 session 事件推回后替换 */
const PENDING_PREFIX = 'pending-'

/** 单条消息附件数上限（与后端 AGENT_ATTACHMENT_MAX_COUNT 一致，前端先拦一道） */
const MAX_ATTACHMENTS = 4

/** 单附件大小上限，与后端 AGENT_ATTACHMENT_MAX_SIZE_MB 一致 */
const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024

/** 用户主动停止不是错误，不该弹提示。同时兼容 DOMException 与普通 Error */
function isAbortError(error: unknown): boolean {
  return (error as { name?: string } | null)?.name === 'AbortError'
}

function messageOf(error: unknown, fallback: string): string {
  if (isAbortError(error)) return fallback
  return error instanceof Error && error.message ? error.message : fallback
}

export const useChatStore = defineStore('chat', () => {
  // ---------- 状态 ----------
  /**
   * 会话列表，只包含当前 assistantType 的会话。
   *
   * 两个 Agent 页面共用同一个 store 实例，列表必须按类型重新加载，
   * 否则办公 Agent 建的会话会出现在编程 Agent 的历史里，人格串味。
   */
  const sessions = ref<ChatSession[]>([])
  const currentSessionId = ref<string | null>(null)
  const isLoading = ref(false)
  const assistantType = ref<AssistantType>('coding')
  /** 最近一次失败原因，由页面 watch 后弹提示并清空 */
  const errorMessage = ref('')
  /** 截断自动续写等非致命提醒，由输入区进度条组件内联展示，done/error 时清空 */
  const contextNotice = ref('')

  /** 已上传成功、等待随下一条消息发送的附件（跨会话保留，属输入框状态而非会话状态） */
  const pendingAttachments = ref<ChatAttachmentMeta[]>([])
  /** 并发上传计数：多个文件同时上传时，任何一个完成都别把状态误置为 false */
  const uploadingCount = ref(0)
  const isUploading = computed(() => uploadingCount.value > 0)

  // 以下两项不参与渲染，用普通变量而非 ref，避免多余的响应式开销
  let activeController: AbortController | null = null
  /** 已拉取过 messages 的会话 id，避免每次切换都重复请求详情 */
  const detailLoaded = new Set<string>()

  // ---------- 计算属性 ----------
  const currentSession = computed(
    () => sessions.value.find((s) => s.id === currentSessionId.value) ?? null,
  )

  const currentMessages = computed<ChatMessage[]>(() => currentSession.value?.messages ?? [])

  // ---------- 生成控制 ----------
  /**
   * 中止正在进行的流式生成。无生成时是空操作，可安全重复调用。
   */
  function stopGeneration() {
    activeController?.abort()
    activeController = null
    // 中止后 ask_user 的待答问题会随流一起取消，卡片不应再可提交
    for (const message of currentSession.value?.messages ?? []) {
      if (message.question && !message.question.answered) message.question.expired = true
    }
  }

  function setAssistantType(type: AssistantType) {
    assistantType.value = type
  }

  // ---------- 会话增删查 ----------
  /**
   * 加载指定 Agent 的会话列表，页面 onMounted 时调用。
   *
   * 列表接口不返回 messages，切换会话时再按需拉详情。
   */
  async function loadSessions(type: AssistantType = assistantType.value) {
    stopGeneration()
    assistantType.value = type
    detailLoaded.clear()
    try {
      const data = await getChatSessions(type)
      const selected = currentSessionId.value
      sessions.value = data.sessions
      // 列表接口不带 messages：若原会话仍属于该 Agent，需要补拉一次详情，否则界面会显示空对话
      if (selected && !selected.startsWith(PENDING_PREFIX) && data.sessions.some((s) => s.id === selected)) {
        await switchSession(selected)
      } else {
        currentSessionId.value = null
      }
    } catch (error) {
      if (!isAbortError(error)) errorMessage.value = messageOf(error, '加载会话列表失败')
    }
  }

  /**
   * 切换到指定会话并按需拉取消息详情。
   *
   * 先停止正在进行的生成：否则上一个会话的 delta 会继续写进新会话的消息里。
   * 这里集中在 store 内做，页面就不必各自记得调用 stopGeneration。
   */
  async function switchSession(sessionId: string) {
    if (sessionId === currentSessionId.value && detailLoaded.has(sessionId)) return
    stopGeneration()
    currentSessionId.value = sessionId
    if (detailLoaded.has(sessionId)) return

    const target = sessions.value.find((s) => s.id === sessionId)
    if (!target) return
    try {
      const detail = await getChatSession(sessionId)
      // 写回按 id 找到的那个对象，而非「当前会话」：
      // 用户快速连点切换时，慢的响应不该污染已经切走的新会话
      target.messages = detail.messages ?? []
      target.title = detail.title
      target.updated_at = detail.updated_at
      target.context_usage = detail.context_usage ?? null
      detailLoaded.add(sessionId)
    } catch (error) {
      if (!isAbortError(error)) errorMessage.value = messageOf(error, '加载会话详情失败')
    }
  }

  /**
   * 新建空会话并选中。
   *
   * 走后端拿真实 id（原先用 Date.now() 造 id，后端根本不认）。
   * 标题留默认即可，发第一条消息时后端会改成消息前 20 字。
   */
  async function createSession(type: AssistantType = assistantType.value) {
    stopGeneration()
    try {
      const created = await createChatSession(type)
      sessions.value.unshift({ ...created, messages: [] })
      detailLoaded.add(created.id)
      currentSessionId.value = created.id
    } catch (error) {
      errorMessage.value = messageOf(error, '新建会话失败')
    }
  }

  /**
   * 删除会话。删的是当前会话时回到欢迎态，而不是自动选中下一条——
   * 列表里的会话都还没加载 messages，选中只会显示一个空对话。
   */
  async function deleteSession(sessionId: string) {
    if (sessionId === currentSessionId.value) stopGeneration()
    try {
      await deleteChatSession(sessionId)
    } catch (error) {
      errorMessage.value = messageOf(error, '删除会话失败')
      return
    }
    const index = sessions.value.findIndex((s) => s.id === sessionId)
    if (index > -1) sessions.value.splice(index, 1)
    detailLoaded.delete(sessionId)
    if (currentSessionId.value === sessionId) currentSessionId.value = null
  }

  // ---------- 附件上传 ----------
  /**
   * 上传附件进入待发送区。数量与大小在前端先拦一道给出即时反馈，
   * 类型白名单等真正校验仍由后端把关，失败信息原样透出。
   */
  async function uploadPendingAttachment(file: File) {
    if (pendingAttachments.value.length >= MAX_ATTACHMENTS) {
      errorMessage.value = `一条消息最多带 ${MAX_ATTACHMENTS} 个附件`
      return
    }
    if (file.size > MAX_ATTACHMENT_BYTES) {
      errorMessage.value = '附件不能超过 10MB'
      return
    }
    uploadingCount.value += 1
    try {
      const uploaded = await uploadAttachment(file)
      // 并发上传时前面的请求可能刚占满名额，放进列表前再校验一次
      if (pendingAttachments.value.length >= MAX_ATTACHMENTS) {
        errorMessage.value = `一条消息最多带 ${MAX_ATTACHMENTS} 个附件`
        return
      }
      pendingAttachments.value.push(uploaded)
    } catch (error) {
      errorMessage.value = messageOf(error, '附件上传失败')
    } finally {
      uploadingCount.value -= 1
    }
  }

  function removePendingAttachment(attachmentId: string) {
    const index = pendingAttachments.value.findIndex((a) => a.id === attachmentId)
    if (index > -1) pendingAttachments.value.splice(index, 1)
  }

  // ---------- 提问应答 ----------
  /**
   * 提交对 ask_user 提问的回答。
   *
   * 成功后标记卡片已回复，后端会沿原 SSE 流继续生成；
   * 失败（超时/流已中止）则标记失效，避免用户反复提交一个已不存在的问题。
   */
  async function answerQuestion(question: ChatQuestion, answer: string): Promise<boolean> {
    if (question.answered || question.expired) return false
    try {
      await answerChatQuestion(question.id, answer)
      question.answered = true
      question.answer = answer
      // 后端已继续生成，恢复该气泡的打字指示器
      const owner = currentSession.value?.messages?.find((m) => m.question === question)
      if (owner) owner.loading = true
      return true
    } catch (error) {
      question.expired = true
      errorMessage.value = messageOf(error, '回答提交失败，提问可能已失效')
      return false
    }
  }

  // ---------- 流式对话 ----------
  /**
   * 发送一条消息并以流式接收回复。
   *
   * 没有当前会话时不预先调 POST /sessions：后端会自动建会话，
   * 并通过首个 session 事件把真实 id 推回来，届时替换本地占位 id 即可。
   */
  async function sendMessage(content: string) {
    const text = content.trim()
    if (!text || isLoading.value) return

    errorMessage.value = ''
    contextNotice.value = ''

    if (!currentSessionId.value) {
      const pending: ChatSession = {
        id: `${PENDING_PREFIX}${Date.now()}`,
        assistant_type: assistantType.value,
        title: '新对话',
        created_at: Date.now(),
        updated_at: Date.now(),
        messages: [],
      }
      sessions.value.unshift(pending)
      currentSessionId.value = pending.id
    }

    const session = currentSession.value
    if (!session) return
    // 先赋值再单独读取：`session.messages ??= []` 在字段为 undefined 时，
    // 表达式结果是右侧那个原始数组，会绕过响应式代理
    if (!session.messages) session.messages = []
    const messages = session.messages

    // 读取待发送附件后立刻清空：无论后续流成败，这批附件都算已随消息交出，
    // 失败重发时用户重新选择即可，避免旧的 id 残留重复发送
    const attachmentIds = pendingAttachments.value.map((a) => a.id)
    const attachments = attachmentIds.length ? [...pendingAttachments.value] : undefined
    pendingAttachments.value = []

    const now = Date.now()
    messages.push({
      id: `local-user-${now}`,
      role: 'user',
      content: text,
      timestamp: now,
      ...(attachments ? { attachments } : {}),
    })
    messages.push({
      id: `local-assistant-${now}`,
      role: 'assistant',
      content: '',
      timestamp: now,
      loading: true,
    })
    // 必须从响应式数组里读回代理对象再改字段：直接改 push 进去的那个原始对象，
    // 模板拿到的 reactive 代理收不到 set 通知，打字机效果不会刷新
    const reply = messages[messages.length - 1]!

    isLoading.value = true
    activeController = new AbortController()

    try {
      await streamChat(
        {
          session_id: session.id.startsWith(PENDING_PREFIX) ? null : session.id,
          assistant_type: assistantType.value,
          message: text,
          ...(attachmentIds.length ? { attachment_ids: attachmentIds } : {}),
        },
        // 绑定 session 与 reply 两个对象引用：即便流中途被切走，
        // 残余事件也只会写进原来那个会话，不会串到新会话里
        (event) => handleStreamEvent(event, session, reply),
        activeController.signal,
      )
    } catch (error) {
      // 主动停止时保留已生成的部分，只关掉打字指示器
      if (!isAbortError(error)) {
        errorMessage.value = messageOf(error, '对话失败')
        if (!reply.content) reply.content = '对话失败，请稍后重试。'
      }
    } finally {
      // 主动停止不会走 done/error 分支，这里兜底清掉续写提示
      contextNotice.value = ''
      reply.loading = false
      isLoading.value = false
      activeController = null
    }
  }

  function handleStreamEvent(event: StreamEvent, session: ChatSession, reply: ChatMessage) {
    switch (event.type) {
      case 'session': {
        // 用户可能已切走：只有原会话仍处于选中状态时才同步新 id，避免旧流劫持当前选中
        const wasCurrent = currentSessionId.value === session.id
        if (session.id !== event.session_id) session.id = event.session_id
        if (wasCurrent) currentSessionId.value = event.session_id
        if (event.title) session.title = event.title
        // 本地 messages 已是最新，标记为已加载，省掉一次详情请求
        detailLoaded.add(event.session_id)
        break
      }
      case 'delta':
        reply.content += event.content
        break
      case 'notice':
        // 非致命提醒：截断续写期间 delta 会继续追加，无需干预，仅给用户一个可见提示
        contextNotice.value =
          event.event === 'truncated_resume' ? '回复过长被截断，已自动续写…' : '回复较长，可能仍有截断'
        break
      case 'question':
        // 后端暂停本轮等待回答：挂到气泡上供交互卡片渲染，并隐藏无限打字指示器
        reply.question = {
          id: event.question_id,
          content: event.content,
          options: event.options ?? [],
          multiSelect: event.multi_select,
          allowFreeText: event.allow_free_text !== false,
          // 加 2 秒宽限：事件到达本身有网络延迟，避免比后端提前判定失效
          expiresAt: Date.now() + Math.max(event.timeout_seconds, 0) * 1000 + 2000,
        }
        reply.loading = false
        break
      case 'done':
        // 用完整文本对齐一次，防止中途丢 delta 导致内容缺失
        reply.content = event.content
        // run_python 生成的产物文件挂到回复气泡，渲染与历史回读共用同一字段
        if (event.attachments?.length) reply.attachments = event.attachments
        // 上下文占用写回会话对象：进度条展示 + 切会话回来仍可恢复
        session.context_usage = event.context_usage ?? null
        contextNotice.value = ''
        reply.loading = false
        session.updated_at = Date.now()
        if (event.notified) {
          // 站内通知是后台异步落库的，稍等再刷新未读数，让徽标与弹窗及时出现
          setTimeout(() => useMessageStore().fetchUnreadCount(true), 1500)
        }
        break
      case 'error':
        errorMessage.value = event.message
        contextNotice.value = ''
        if (!reply.content) reply.content = event.message
        reply.loading = false
        break
    }
  }

  return {
    sessions,
    currentSessionId,
    currentSession,
    currentMessages,
    isLoading,
    assistantType,
    errorMessage,
    contextNotice,
    pendingAttachments,
    isUploading,
    loadSessions,
    switchSession,
    createSession,
    deleteSession,
    setAssistantType,
    stopGeneration,
    uploadPendingAttachment,
    removePendingAttachment,
    answerQuestion,
    sendMessage,
  }
})
