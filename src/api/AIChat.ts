import { get, post, del, request, refreshAccessToken } from './request'
import { readSSE } from '@/utils/sse'
import { useUserInformationStore } from '@/stores/UserInformation'
import type {
  AgentStatus,
  AssistantType,
  ChatAttachmentMeta,
  ChatSession,
  ChatSessionListResponse,
  ChatStreamRequest,
  MemoryResponse,
  StreamEvent,
} from '@/types/chat'

/* ---------------- 会话与记忆（走 axios，有信封、有超时、有 401 自动刷新） ---------------- */

/**
 * 获取当前用户的会话列表（按 updated_at 倒序，不含 messages）
 *
 * @param assistantType 按 Agent 类型筛选。必传——两个页面共用一套端点，
 *                      不筛会导致办公 Agent 的会话出现在编程 Agent 的历史里。
 */
export function getChatSessions(assistantType: AssistantType, page = 1, pageSize = 20) {
  return get<ChatSessionListResponse>('/ai/sessions', {
    assistant_type: assistantType,
    page,
    page_size: pageSize,
  })
}

/**
 * 获取单个会话详情（含完整消息流）
 */
export function getChatSession(sessionId: string) {
  return get<ChatSession>(`/ai/sessions/${sessionId}`)
}

/**
 * 新建空会话。
 *
 * 注意：发第一条消息时后端会自动建会话并通过 session 事件推回 id，
 * 这个接口只在「点新对话就想立刻在列表里占位」时才需要。
 */
export function createChatSession(assistantType: AssistantType, title?: string) {
  return post<ChatSession>('/ai/sessions', { assistant_type: assistantType, title })
}

/**
 * 删除会话
 */
export function deleteChatSession(sessionId: string) {
  return del<null>(`/ai/sessions/${sessionId}`)
}

/**
 * 提交对 Agent 提问（ask_user）的回答
 *
 * 问题超时/已回答/不属于当前用户时后端返回 404，调用方应把卡片标记为已失效。
 */
export function answerChatQuestion(questionId: string, answer: string) {
  return post<{ question_id: string }>('/ai/chat/answers', {
    question_id: questionId,
    answer,
  })
}

/**
 * 获取当前用户的长期记忆
 */
export function getMemory() {
  return get<MemoryResponse>('/ai/memory')
}

/**
 * 清空当前用户的长期记忆
 */
export function clearMemory() {
  return del<{ cleared: boolean }>('/ai/memory')
}

/**
 * 探测中转站连通性与当前 mock 状态
 */
export function getAgentStatus() {
  return get<AgentStatus>('/ai/status')
}

/* ---------------- 附件（走 axios：拦截器自动带 token、FormData 自动删 Content-Type） ---------------- */

/**
 * 上传聊天附件（图片/文本/Excel），返回后端生成的附件元数据。
 *
 * 后端限制单附件 10MB，正常内网上传几秒内完成，放宽超时只为兜底弱网。
 */
export function uploadAttachment(file: File, onProgress?: (percent: number) => void) {
  const form = new FormData()
  form.append('file', file)
  return request<ChatAttachmentMeta>({
    url: '/ai/attachments',
    method: 'POST',
    data: form,
    timeout: 60000,
    onUploadProgress: onProgress
      ? (e) => {
          if (e.total) onProgress(Math.round((e.loaded / e.total) * 100))
        }
      : undefined,
  })
}

/**
 * 附件原文件地址。仅用于展示拼装，请求时必须自行带 Authorization 头，
 * 不要把 token 拼进 URL（会出现在浏览器历史、代理日志里）。
 */
export function attachmentRawUrl(attachmentId: string): string {
  return `${import.meta.env.VITE_API_URL}/ai/attachments/${attachmentId}/raw`
}

/**
 * 携带 Authorization 头拉取附件本体（图片预览 / 下载共用）。
 * fetch 绕过 axios 拦截器，401 时手动刷新令牌重试一次。
 */
export async function fetchAttachmentBlob(attachmentId: string, signal?: AbortSignal): Promise<Blob> {
  const url = attachmentRawUrl(attachmentId)
  const send = (token: string) =>
    fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal,
    })
  let res = await send(useUserInformationStore().access_token)
  if (res.status === 401 && !signal?.aborted) {
    res = await send(await refreshAccessToken())
  }
  if (!res.ok) {
    throw new Error(
      res.status === 401 ? '登录已过期，请刷新页面后重试' : `加载失败（HTTP ${res.status}）`,
    )
  }
  return res.blob()
}

/* ---------------- 流式对话（绕开 axios，用原生 fetch） ---------------- */

const STREAM_PATH = '/ai/chat/stream'

/**
 * 发起一轮流式对话，边收边把事件交给回调
 *
 * 为什么不用 axios：axios 的 responseType 无法暴露 ReadableStream，拿不到增量，
 * 只能等完整响应；而实例默认 timeout 是 5 秒，中转站排队最长可达 300 秒。
 *
 * 不设超时——fetch 无默认超时，生命周期完全由传入的 AbortSignal 控制，
 * 正好适配上游长时间排队。
 *
 * @throws Error 流开始前就能判定的错（未登录、参数非法、会话不存在），消息取自信封的 message
 */
export async function streamChat(
  payload: ChatStreamRequest,
  onEvent: (event: StreamEvent) => void,
  signal?: AbortSignal,
): Promise<void> {
  let res = await fetchStream(payload, signal)

  // fetch 绕过了 axios 拦截器的 401 自动刷新，这里手动补一次：换新 token 后重放
  if (res.status === 401 && !signal?.aborted) {
    const token = await refreshAccessToken()
    res = await fetchStream(payload, signal, token)
  }

  const contentType = res.headers.get('content-type') ?? ''
  if (!res.ok || contentType.includes('application/json')) {
    throw new Error(await extractErrorMessage(res))
  }

  await readSSE(res, onEvent)
}

/**
 * 发出一次流式请求。Authorization 头手动携带，因为 fetch 不走 axios 的请求拦截器。
 */
async function fetchStream(
  payload: ChatStreamRequest,
  signal?: AbortSignal,
  token?: string,
): Promise<Response> {
  const bearer = token ?? useUserInformationStore().access_token
  return fetch(`${import.meta.env.VITE_API_URL}${STREAM_PATH}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
    },
    body: JSON.stringify(payload),
    signal,
  })
}

/**
 * 从错误响应里取出可展示的文案
 *
 * 流开始前的错误是标准信封 JSON；但也可能是反代返回的 HTML，故解析失败时降级。
 */
async function extractErrorMessage(res: Response): Promise<string> {
  try {
    const body = await res.json()
    return body?.message || `请求失败（HTTP ${res.status}）`
  } catch {
    return `请求失败（HTTP ${res.status}）`
  }
}
