<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useChatStore } from '@/stores/chat'
import { attachmentIcon } from '@/utils/attachment'
import AttachmentPreview from '@/components/AI/AttachmentPreview.vue'
import AuthImage from '@/components/AI/AuthImage.vue'
import ChatMarkdown from '@/components/AI/ChatMarkdown.vue'
import AskUserCard from '@/components/AI/AskUserCard.vue'
import ContextUsageBar from '@/components/AI/ContextUsageBar.vue'
import type { ChatAttachmentMeta, ChatSession } from '@/types/chat'
import agentIcon from '@/assets/ui/officeagent.png'

const route = useRoute()
const chatStore = useChatStore()

const inputMessage = ref('')
const textareaRef = ref<HTMLTextAreaElement | null>(null)
const messagesRef = ref<HTMLDivElement | null>(null)
const historyOpen = ref(false)
const fileInputRef = ref<HTMLInputElement | null>(null)
const previewRef = ref<InstanceType<typeof AttachmentPreview> | null>(null)

/** 文件选择器 accept 白名单，与后端 attachment_service 支持的类型一致 */
const ATTACHMENT_ACCEPT = [
  '.png', '.jpg', '.jpeg', '.webp', '.gif',
  '.txt', '.md', '.csv', '.tsv', '.log', '.json', '.xml', '.yaml', '.yml',
  '.html', '.css', '.py', '.js', '.ts', '.java', '.sql', '.bat', '.sh',
  '.xlsx', '.xlsm', '.pdf', '.docx', '.pptx',
].join(',')

const pendingAttachments = computed(() => chatStore.pendingAttachments)
const isUploading = computed(() => chatStore.isUploading)

const messages = computed(() => chatStore.currentMessages)
const isLoading = computed(() => chatStore.isLoading)
const sessions = computed(() => chatStore.sessions)
const currentSessionId = computed(() => chatStore.currentSessionId)
const isEmpty = computed(() => messages.value.length === 0)

const canSend = computed(
  () => inputMessage.value.trim().length > 0 && !isLoading.value && !isUploading.value,
)

/** 距底部小于这个距离才算「正在看最新内容」，此时才自动跟随滚动 */
const NEAR_BOTTOM_PX = 80

async function handleSend() {
  if (!canSend.value) return

  const message = inputMessage.value.trim()
  inputMessage.value = ''
  if (textareaRef.value) textareaRef.value.style.height = 'auto'

  await chatStore.sendMessage(message)
  await nextTick()
  scrollToBottom()
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}

function openFilePicker() {
  fileInputRef.value?.click()
}

async function handleFilesChosen(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  input.value = ''
  for (const file of files) await chatStore.uploadPendingAttachment(file)
}

function openPreview(meta: ChatAttachmentMeta) {
  previewRef.value?.open(meta)
}

/* ---------- 拖拽上传：计数器法，进子元素会多出 enter/leave，靠计数抵消 ---------- */

const dragDepth = ref(0)

function handleDragEnter(e: DragEvent) {
  if (Array.from(e.dataTransfer?.types ?? []).includes('Files')) dragDepth.value++
}

function handleDragLeave() {
  if (dragDepth.value > 0) dragDepth.value--
}

async function handleDrop(e: DragEvent) {
  dragDepth.value = 0
  const files = Array.from(e.dataTransfer?.files ?? [])
  for (const file of files) await chatStore.uploadPendingAttachment(file)
}

/** 粘贴上传：截图（Snipping Tool 等）与复制的文件都会出现在 clipboardData.files 里 */
async function handlePaste(e: ClipboardEvent) {
  const files = Array.from(e.clipboardData?.files ?? [])
  if (!files.length) return
  e.preventDefault()
  for (const file of files) await chatStore.uploadPendingAttachment(file)
}

function autoResize() {
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
    textareaRef.value.style.height = `${Math.min(textareaRef.value.scrollHeight, 160)}px`
  }
}

function isNearBottom(): boolean {
  const el = messagesRef.value
  if (!el) return true
  return el.scrollHeight - el.scrollTop - el.clientHeight < NEAR_BOTTOM_PX
}

function scrollToBottom() {
  const el = messagesRef.value
  if (el) el.scrollTop = el.scrollHeight
}

// 流式期间跟随滚动，但用户上翻阅读时不打断
watch(
  () => messages.value[messages.value.length - 1]?.content,
  () => {
    if (isNearBottom()) nextTick(scrollToBottom)
  },
)

// 提问卡片出现时直接滚到底部，确保用户看到待回答的问题
watch(
  () => messages.value[messages.value.length - 1]?.question?.id,
  (id) => {
    if (id) nextTick(scrollToBottom)
  },
)

// store 记录的失败原因统一弹提示，弹完清空避免重复
watch(
  () => chatStore.errorMessage,
  (msg) => {
    if (!msg) return
    ElMessage.error(msg)
    chatStore.errorMessage = ''
  },
)

async function handleNewChat() {
  await chatStore.createSession()
  historyOpen.value = false
}

async function handleSwitchSession(sessionId: string) {
  // switchSession 内部会先中止正在进行的流，避免旧会话的增量写进新会话
  await chatStore.switchSession(sessionId)
  historyOpen.value = false
  nextTick(() => scrollToBottom())
}

async function handleDeleteSession(sessionId: string, event: Event) {
  event.stopPropagation()
  if (confirm('确定要删除这个对话吗？')) {
    await chatStore.deleteSession(sessionId)
  }
}

/**
 * 标题由后端在收到首条消息时生成（取前 20 字），直接用即可。
 * 列表接口不返回 messages，不能再像以前那样从消息里推导。
 */
function getSessionTitle(session: ChatSession): string {
  return session.title || '新对话'
}

function formatTime(timestamp: number): string {
  const date = new Date(timestamp)
  const diff = Date.now() - date.getTime()

  if (diff < 24 * 60 * 60 * 1000) {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }
  if (diff < 48 * 60 * 60 * 1000) return '昨天'
  return date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
}

onMounted(async () => {
  // loadSessions 内部会把 assistantType 设为 office，并且只拉这个类型的会话，
  // 避免与编程 Agent 的历史混在一起
  await chatStore.loadSessions('office')
  // 消息中心「打开对话」深链：?session=<id>，仅在该 Agent 的会话列表里存在时切换
  const target = route.query.session
  if (typeof target === 'string' && target && sessions.value.some((s) => s.id === target)) {
    await chatStore.switchSession(target)
  }
  scrollToBottom()
})

// 离开页面必须中止流：否则请求会继续跑，增量还会往已卸载视图的会话里写
onUnmounted(() => chatStore.stopGeneration())
</script>

<template>
  <div class="agent-frame">
    <!-- 中间列：对话舞台（支持拖入文件上传） -->
    <section class="stage" data-tour="ai-stage" :class="{ 'stage--empty': isEmpty }" @dragenter.prevent="handleDragEnter" @dragover.prevent
      @dragleave="handleDragLeave" @drop.prevent="handleDrop">
      <!-- 拖拽悬浮层：pointer-events 关闭，让 drop 事件继续落在舞台上 -->
      <div v-if="dragDepth > 0" class="drop-overlay">
        <i class="fas fa-paperclip"></i>
        <span>松开以添加附件</span>
      </div>

      <!-- 窄屏顶栏：仅在历史面板收起为抽屉时出现 -->
      <div class="stage__bar">
        <span class="stage__bar-title">办公智能体</span>
        <button class="icon-btn" aria-label="打开对话历史" @click="historyOpen = true">
          <i class="fas fa-clock-rotate-left"></i>
        </button>
      </div>

      <div class="stage__flow">
        <!-- 欢迎态：居中，产生对话后整体消失 -->
        <div v-if="isEmpty" class="welcome">
          <img class="welcome__icon" :src="agentIcon" alt="" />
          <h2 class="welcome__title">办公智能体</h2>
          <p class="welcome__desc">
            我可以帮你分析 Excel 数据、生成 PPT 大纲、规范化 Word 排版，说清目标即可开始。
          </p>
        </div>

        <!-- 对话态：消息流 -->
        <div v-else ref="messagesRef" class="messages">
          <div v-for="message in messages" :key="message.id" class="row" :class="`row--${message.role}`">
            <div class="bubble">
              <div v-if="message.attachments?.length" class="attachments">
                <template v-for="meta in message.attachments" :key="meta.id">
                  <AuthImage v-if="meta.kind === 'image'" class="attachments__image"
                    :attachment-id="meta.id" :alt="meta.filename" @click="openPreview(meta)" />
                  <button v-else type="button" class="attachments__file" :title="`预览 ${meta.filename}`"
                    @click="openPreview(meta)">
                    <i class="fas" :class="attachmentIcon(meta.kind)"></i>
                    <span>{{ meta.filename }}</span>
                  </button>
                </template>
              </div>
              <!-- 助手消息按 markdown 渲染；用户消息保持纯文本（避免用户输入的 * # 等被当作语法） -->
              <ChatMarkdown v-if="message.content && message.role === 'assistant'" :content="message.content" />
              <span v-else-if="message.content">{{ message.content }}</span>
              <!-- ask_user：本轮暂停等待用户选择，提交后原流继续生成 -->
              <AskUserCard v-if="message.question" :key="message.question.id" :question="message.question" />
            </div>
            <div v-if="message.loading" class="typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>
      </div>

      <!-- 输入区：空态时随欢迎语居中，对话后停靠底部 -->
      <div class="dock" data-tour="ai-composer">
        <div class="composer">
          <!-- 待发送附件：图片显示缩略图，其余显示文件名 -->
          <div v-if="pendingAttachments.length" class="chips">
            <div v-for="meta in pendingAttachments" :key="meta.id" class="chip"
              :class="meta.kind === 'image' ? 'chip--image' : 'chip--file'">
              <AuthImage v-if="meta.kind === 'image'" :attachment-id="meta.id" :alt="meta.filename" />
              <template v-else>
                <i class="fas" :class="attachmentIcon(meta.kind)"></i>
                <span class="chip__name">{{ meta.filename }}</span>
              </template>
              <button class="chip__remove" aria-label="移除附件" title="移除附件"
                @click="chatStore.removePendingAttachment(meta.id)">
                <i class="fas fa-xmark"></i>
              </button>
            </div>
          </div>
          <textarea ref="textareaRef" v-model="inputMessage" placeholder="向办公智能体提问，Enter 发送 / Shift+Enter 换行" rows="1"
            :disabled="isLoading" @keydown="handleKeydown" @input="autoResize" @paste="handlePaste"></textarea>
          <div class="composer__actions">
            <button class="icon-btn attach" data-tour="ai-attach" aria-label="添加附件" title="添加附件" :disabled="isLoading || isUploading"
              @click="openFilePicker">
              <i class="fas" :class="isUploading ? 'fa-spinner fa-spin' : 'fa-paperclip'"></i>
            </button>
            <!-- 隐藏的多选文件输入，accept 与后端白名单一致 -->
            <input ref="fileInputRef" class="file-input" type="file" multiple :accept="ATTACHMENT_ACCEPT"
              @change="handleFilesChosen" />
            <!-- 上下文占用进度条 + 截断续写提醒（无数据时自身不渲染） -->
            <ContextUsageBar />
            <button v-if="isLoading" class="send" aria-label="停止生成" title="停止生成" @click="chatStore.stopGeneration()">
              <i class="fas fa-circle-stop"></i>
            </button>
            <button v-else class="send" :disabled="!canSend" aria-label="发送" @click="handleSend">
              <i class="fas fa-arrow-up"></i>
            </button>
          </div>
        </div>
        <p class="dock__hint" data-tour="ai-hint">AI 生成的内容可能不准确，请核对后使用</p>
      </div>
    </section>

    <!-- 右侧列：对话历史 -->
    <div v-if="historyOpen" class="scrim" @click="historyOpen = false"></div>
    <aside class="history" data-tour="ai-history" :class="{ 'history--open': historyOpen }">
      <div class="history__head">
        <span class="history__label">对话历史</span>
        <button class="icon-btn" aria-label="关闭" @click="historyOpen = false">
          <i class="fas fa-xmark"></i>
        </button>
      </div>

      <div class="history__new">
        <button class="new-btn" @click="handleNewChat">
          <i class="fas fa-plus"></i>
          <span>新对话</span>
        </button>
      </div>

      <div class="history__list">
        <div v-for="session in sessions" :key="session.id" class="item"
          :class="{ 'item--active': session.id === currentSessionId }" @click="handleSwitchSession(session.id)">
          <div class="item__body">
            <div class="item__title">{{ getSessionTitle(session) }}</div>
            <div class="item__time">{{ formatTime(session.updated_at) }}</div>
          </div>
          <button class="item__delete" title="删除对话" aria-label="删除对话" @click="handleDeleteSession(session.id, $event)">
            <i class="fas fa-trash-can"></i>
          </button>
        </div>

        <div v-if="sessions.length === 0" class="history__empty">
          <i class="far fa-comments"></i>
          <p>暂无对话记录</p>
        </div>
      </div>
    </aside>

    <!-- 附件在线预览（pdf/word/excel/ppt/图片/文本） -->
    <AttachmentPreview ref="previewRef" />
  </div>
</template>

<style scoped>
/* DeepSeek 风格的局部色板，避免与全局 token 冲突 */
.agent-frame {
  --ds-brand: #4176e6;
  --ds-brand-hover: #3565cf;
  --ds-brand-soft: #edf3fe;
  --ds-border: #e4e7ee;
  --ds-surface: #ffffff;
  --ds-surface-sub: #f7f8fa;
  --ds-text: #1b1b1c;
  --ds-text-2: #5f646c;
  --ds-text-3: #9aa0a8;

  height: 100%;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 296px;
  background: var(--ds-surface);
  border: 1px solid var(--ds-border);
  border-radius: 20px;
  box-shadow:
    0 1px 3px rgba(20, 30, 60, 0.04),
    0 18px 40px -28px rgba(20, 30, 60, 0.35);
  overflow: hidden;
}

/* ---------- 中间舞台 ---------- */
.stage {
  position: relative;
  min-width: 0;
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* 空态：欢迎语与输入框作为一组垂直居中 */
.stage--empty {
  position: relative;
  justify-content: center;
}

.stage__bar {
  display: none;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  border-bottom: 1px solid var(--ds-border);
  flex: none;
}

.stage__bar-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--ds-text);
}

.stage__flow {
  flex: 1 1 auto;
  min-height: 0;
  max-height: 76vh;
  display: flex;
  flex-direction: column;
}

.stage--empty .stage__flow {
  flex: 0 0 auto;
}

/* ---------- 欢迎态 ---------- */
.welcome {
  padding: 0 24px 36px;
  text-align: center;
}

/* 素材自带底座与留白，不再套容器，避免比例失真 */
.welcome__icon {
  display: block;
  width: 132px;
  height: 132px;
  object-fit: contain;
  margin: 0 auto 8px;
  filter: drop-shadow(0 14px 30px rgba(65, 118, 230, 0.16));
}

.welcome__title {
  margin: 0 0 10px;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ds-text);
}

.welcome__desc {
  margin: 0 auto;
  max-width: 440px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--ds-text-2);
}

/* ---------- 消息流 ---------- */
.messages {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 20px 8px;
  scrollbar-width: thin;
  scrollbar-color: #cfd5e0 transparent;
}

.messages::-webkit-scrollbar {
  width: 8px;
}

.messages::-webkit-scrollbar-thumb {
  background: #cfd5e0;
  border: 2px solid transparent;
  border-radius: 999px;
  background-clip: content-box;
}

.messages::-webkit-scrollbar-thumb:hover {
  background: #b9c1cf;
  background-clip: content-box;
}

.messages::-webkit-scrollbar-track {
  background: transparent;
}

.row {
  width: 100%;
  max-width: 760px;
  margin: 0 auto 20px;
  animation: row-in 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes row-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.row--user {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

/* 用户：柔和气泡；助手：无气泡的整栏排版，长文更好读 */
.row--user .bubble {
  max-width: 82%;
  padding: 11px 15px;
  background: linear-gradient(135deg, #eef4ff 0%, #e3ecff 100%);
  border-radius: 18px 18px 6px 18px;
  box-shadow: 0 1px 2px rgba(20, 30, 60, 0.05);
  color: var(--ds-text);
}

.row--assistant .bubble {
  padding: 0;
  background: none;
  color: var(--ds-text);
}

.bubble {
  font-size: 14px;
  line-height: 1.75;
  word-break: break-word;
  white-space: pre-wrap;
}

.typing {
  display: flex;
  gap: 5px;
  margin-top: 10px;
}

.typing span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #9db9f5;
  animation: typing-bounce 1.4s infinite ease-in-out both;
}

.typing span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes typing-bounce {

  0%,
  80%,
  100% {
    transform: scale(0.4);
    opacity: 0.5;
  }

  40% {
    transform: scale(1);
    opacity: 1;
  }
}

/* ---------- 输入区 ---------- */
.dock {
  flex: none;
  padding: 12px 20px 16px;
}

.composer {
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 14px 14px 10px 18px;
  background: var(--ds-surface);
  border: 1px solid var(--ds-border);
  border-radius: 20px;
  box-shadow:
    0 2px 6px rgba(20, 30, 60, 0.04),
    0 12px 28px -18px rgba(20, 30, 60, 0.28);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.composer:focus-within {
  border-color: var(--ds-brand);
  box-shadow:
    0 0 0 3px rgba(65, 118, 230, 0.12),
    0 4px 16px rgba(20, 30, 60, 0.07);
}

.composer textarea {
  display: block;
  width: 100%;
  border: 0;
  background: transparent;
  resize: none;
  font-size: 14px;
  line-height: 1.6;
  color: var(--ds-text);
  max-height: 160px;
  overflow-y: auto;
}

.composer textarea::placeholder {
  color: var(--ds-text-3);
}

.composer textarea:disabled {
  cursor: not-allowed;
}

.composer__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}

.send {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: var(--ds-brand);
  color: #fff;
  font-size: 13px;
  display: grid;
  place-items: center;
  box-shadow: 0 4px 10px -4px rgba(65, 118, 230, 0.55);
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

.send:hover:not(:disabled) {
  background: var(--ds-brand-hover);
  transform: translateY(-1px);
}

.send:disabled {
  background: #dfe3ea;
  cursor: not-allowed;
}

.dock__hint {
  max-width: 760px;
  margin: 8px auto 0;
  text-align: center;
  font-size: 12px;
  color: var(--ds-text-3);
}

/* ---------- 附件：待发送 chips 与气泡内附件 ---------- */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 8px;
}

.chip {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: var(--ds-surface-sub);
  border: 1px solid var(--ds-border);
  border-radius: 12px;
  font-size: 12px;
  color: var(--ds-text-2);
}

.chip--image {
  padding: 4px;
}

.chip--image img {
  display: block;
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 9px;
}

.chip--file i {
  color: var(--ds-brand);
  font-size: 13px;
}

.chip__name {
  max-width: 160px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chip__remove {
  position: absolute;
  top: -7px;
  right: -7px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--ds-text-3);
  color: #fff;
  font-size: 9px;
  display: grid;
  place-items: center;
  box-shadow: 0 1px 3px rgba(20, 30, 60, 0.25);
  transition: background-color 0.15s ease;
}

.chip__remove:hover {
  background: #ef4444;
}

.file-input {
  display: none;
}

/* 回形针靠左，把发送按钮留在右侧 */
.attach {
  margin-right: auto;
}

.attach:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.attachments {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-bottom: 4px;
}

.attachments__image {
  display: block;
  max-width: min(280px, 100%);
  max-height: 220px;
  border-radius: 12px;
  border: 1px solid var(--ds-border);
  cursor: zoom-in;
}

.attachments__file {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  padding: 6px 10px;
  background: rgba(65, 118, 230, 0.08);
  border: 1px solid rgba(65, 118, 230, 0.25);
  border-radius: 12px;
  font-size: 12px;
  font-family: inherit;
  color: var(--ds-brand);
  text-decoration: none;
  cursor: pointer;
}

.attachments__file:hover {
  background: var(--ds-brand-soft);
}

.attachments__file span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---------- 拖拽悬浮层 ---------- */
.drop-overlay {
  position: absolute;
  inset: 0;
  z-index: 15;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: rgba(65, 118, 230, 0.08);
  border: 2px dashed var(--ds-brand);
  border-radius: 18px;
  color: var(--ds-brand);
  font-size: 15px;
  font-weight: 500;
  pointer-events: none;
}

.drop-overlay i {
  font-size: 30px;
}

/* ---------- 通用图标按钮 ---------- */
.icon-btn {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: transparent;
  color: var(--ds-text-2);
  font-size: 14px;
  display: grid;
  place-items: center;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.icon-btn:hover {
  background: rgba(20, 30, 60, 0.06);
  color: var(--ds-text);
}

/* ---------- 右侧历史 ---------- */
.history {
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #fbfcfe 0%, var(--ds-surface-sub) 120px);
  border-left: 1px solid var(--ds-border);
}

.history__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px 10px;
  flex: none;
}

.history__label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--ds-text-3);
}

.history__head .icon-btn {
  display: none;
}

.history__new {
  padding: 0 12px 10px;
  flex: none;
}

.new-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 9px 12px;
  background: var(--ds-surface);
  border: 1px solid var(--ds-border);
  border-radius: 12px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ds-text);
  transition:
    border-color 0.15s ease,
    color 0.15s ease,
    background-color 0.15s ease;
}

.new-btn:hover {
  border-color: var(--ds-brand);
  color: var(--ds-brand);
  background: var(--ds-brand-soft);
}

.history__list {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 0 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  scrollbar-width: thin;
  scrollbar-color: #cfd5e0 transparent;
}

.history__list::-webkit-scrollbar {
  width: 8px;
}

.history__list::-webkit-scrollbar-thumb {
  background: #cfd5e0;
  border: 2px solid transparent;
  border-radius: 999px;
  background-clip: content-box;
}

.item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 11px;
  border-radius: 12px;
  cursor: pointer;
  border: 1px solid transparent;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.item:hover {
  background: rgba(20, 30, 60, 0.045);
}

.item--active {
  background: var(--ds-surface);
  border-color: var(--ds-border);
  box-shadow: 0 1px 2px rgba(20, 30, 60, 0.05);
}

.item__body {
  flex: 1;
  min-width: 0;
}

.item__title {
  font-size: 13px;
  line-height: 1.45;
  color: var(--ds-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item--active .item__title {
  color: var(--ds-brand);
  font-weight: 500;
}

.item__time {
  margin-top: 2px;
  font-size: 11px;
  color: var(--ds-text-3);
}

.item__delete {
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 7px;
  background: transparent;
  color: var(--ds-text-3);
  font-size: 12px;
  display: grid;
  place-items: center;
  opacity: 0;
  transition:
    opacity 0.15s ease,
    background-color 0.15s ease,
    color 0.15s ease;
}

.item:hover .item__delete {
  opacity: 1;
}

.item__delete:hover {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.history__empty {
  padding: 48px 16px;
  text-align: center;
  color: var(--ds-text-3);
}

.history__empty i {
  font-size: 26px;
  opacity: 0.5;
}

.history__empty p {
  margin-top: 10px;
  font-size: 13px;
}

.scrim {
  display: none;
}

/* ---------- 窄屏：历史变为右侧抽屉 ---------- */
@media (max-width: 992px) {
  .agent-frame {
    grid-template-columns: minmax(0, 1fr);
    position: relative;
  }

  .stage__bar {
    display: flex;
  }

  /* 空态下顶栏固定在顶部，不参与居中分组 */
  .stage--empty .stage__bar {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }

  .history {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 296px;
    z-index: 20;
    transform: translateX(100%);
    transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .history--open {
    transform: translateX(0);
  }

  .history__head .icon-btn {
    display: grid;
  }

  .scrim {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 19;
    background: rgba(15, 20, 35, 0.32);
  }
}

@media (max-width: 576px) {
  .agent-frame {
    border-radius: 16px;
  }

  .messages {
    padding: 16px 14px 4px;
  }

  .dock {
    padding: 10px 14px 12px;
  }

  .row--user .bubble {
    max-width: 92%;
  }

  .history {
    width: 84vw;
  }
}
</style>
