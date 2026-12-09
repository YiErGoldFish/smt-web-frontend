/**
 * AI 智能体相关类型定义
 *
 * 字段命名与后端保持一致（snake_case）。后端全项目未配置 alias 生成器，
 * 返回的 JSON 就是 app/schemas/ai.py 里声明的字段名，前端不做转换。
 */

/**
 * 聊天消息角色类型
 */
export type MessageRole = 'user' | 'assistant' | 'system'

/**
 * AI 助手类型：办公智能体 / 编程智能体
 */
export type AssistantType = 'office' | 'coding'

/**
 * 聊天附件元数据（POST /ai/attachments 的返回，也是消息 attachments 数组的元素）
 *
 * kind 决定气泡渲染与预览方式：image 显示缩略图，pdf/word/ppt/excel 走 @vue-office 预览，
 * text 及其余类型显示文件名。file 是 agent 产物的通用兜底类型（未知/无扩展名），
 * 不参与预览，仅提供下载。
 */
export interface ChatAttachmentMeta {
  id: string
  filename: string
  mime: string
  size: number
  kind: 'image' | 'text' | 'excel' | 'pdf' | 'word' | 'ppt' | 'file'
}

/**
 * Agent 在工具循环中发起的一次提问（ask_user 工具）
 *
 * 回答经 POST /ai/chat/answers 提交后，原 SSE 流继续生成；
 * answered / answer / expired 是前端交互状态，刷新页面后不会保留（后端历史不落盘提问）。
 */
export interface ChatQuestion {
  id: string
  content: string
  options: string[]
  multiSelect: boolean
  allowFreeText: boolean
  /** 前端估算的失效时间（毫秒时间戳） */
  expiresAt: number
  answered?: boolean
  answer?: string
  expired?: boolean
}

/**
 * 聊天消息
 *
 * `loading` 是纯前端字段：后端不返回它，只用于渲染打字指示器。
 */
export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  timestamp: number
  loading?: boolean
  /** 随消息上传的附件，历史详情接口原样返回 */
  attachments?: ChatAttachmentMeta[]
  /** ask_user 提问卡片（等待/已回答/已失效） */
  question?: ChatQuestion
}

/**
 * 聊天会话
 *
 * 列表接口（GET /ai/sessions）只返回摘要，不含 `messages`，
 * 消息需要单独调详情接口（GET /ai/sessions/{id}）获取，故此处为可选。
 */
export interface ChatSession {
  id: string
  assistant_type: AssistantType
  title: string
  created_at: number
  updated_at: number
  /** 列表接口返回：会话内消息条数 */
  message_count?: number
  /** 仅详情接口返回 */
  messages?: ChatMessage[]
  /** 最近一轮结束后的上下文占用（详情接口 / done 事件返回，进度条用） */
  context_usage?: ContextUsage | null
}

/**
 * 会话的上下文占用（后端 AGENT_CONTEXT_MAX_TOKENS 为分母）
 */
export interface ContextUsage {
  used_tokens: number
  max_tokens: number
  percent: number
}

/**
 * 流式对话请求体（POST /ai/chat/stream）
 *
 * `session_id` 为空时后端会自动建会话，并通过首个 `session` 事件把 id 推回来，
 * 因此新对话不必先调 POST /ai/sessions。
 */
export interface ChatStreamRequest {
  session_id?: string | null
  assistant_type: AssistantType
  message: string
  /** 随消息发送的附件 id（后端校验归属与数量上限） */
  attachment_ids?: string[]
  /** 预留给工具调用：当前后端尚未使用 */
  context?: Record<string, any>
}

/**
 * 会话列表响应
 */
export interface ChatSessionListResponse {
  sessions: ChatSession[]
  total: number
}

/**
 * 长期记忆条目
 */
export interface MemoryItem {
  id: string
  type: 'preference' | 'fact' | 'project'
  content: string
  created_at: number
  updated_at: number
  source: string
}

/**
 * 当前用户的长期记忆
 */
export interface MemoryResponse {
  user_id: string
  updated_at: number
  items: MemoryItem[]
}

/**
 * 中转站连通性与 mock 状态（GET /ai/status）
 */
export interface AgentStatus {
  base_url: string
  model: string
  mock: boolean
  memory_enabled: boolean
  /** mock 模式下为 null，表示未探测 */
  reachable?: boolean | null
  status_code?: number
  health?: Record<string, any>
  error?: string
  note?: string
}

/* ---------------- SSE 流式事件 ---------------- */

/**
 * 流已建立，携带会话信息。前端由此拿到 session_id。
 */
export interface StreamSessionEvent {
  type: 'session'
  session_id: string
  assistant_type: AssistantType
  title: string
}

/**
 * 一个增量文本片段。经 json.dumps 编码，换行与引号都是安全的。
 */
export interface StreamDeltaEvent {
  type: 'delta'
  content: string
}

/**
 * 后端正在执行某个工具（read_skill / run_python）。仅作进度提示用，
 * 前端当前不展示，静默忽略即可；执行期间持续有事件也能防止代理掐断静默的 SSE。
 */
export interface StreamToolEvent {
  type: 'tool'
  name: string
  status: string
}

/**
 * 本轮生成结束。`content` 是完整回复，用它覆盖累加结果做一次对齐，
 * 防止中途丢 delta 导致内容缺失。`node_id`/`queue_wait_ms` 来自中转站。
 * `attachments` 是本轮 run_python 生成的产物文件，回填进回复消息即复用现有附件渲染。
 * `context_usage` 是本轮结束后的上下文占用，写回会话对象供进度条展示。
 * `notified` 表示后端已调度站内任务通知（消息中心异步落库）。
 */
export interface StreamDoneEvent {
  type: 'done'
  session_id: string
  message_id: string
  content: string
  attachments?: ChatAttachmentMeta[]
  context_usage?: ContextUsage
  node_id?: string | null
  queue_wait_ms?: number | null
  notified?: boolean
}

/**
 * 非致命状态提醒：
 * - truncated_resume：回复被 max_tokens 截断，后端已自动拼回部分答案续写，
 *   delta 随后继续追加，前端无需重置已收内容
 * - truncated_final：续写后仍被截断，内容可用但可能不完整
 */
export interface StreamNoticeEvent {
  type: 'notice'
  event: 'truncated_resume' | 'truncated_final'
  attempt?: number
}

/**
 * Agent 发起提问，本轮生成暂停等待回答。前端渲染选项卡片，
 * 提交后调 POST /ai/chat/answers 唤醒后端继续生成。
 */
export interface StreamQuestionEvent {
  type: 'question'
  question_id: string
  session_id: string
  content: string
  options: string[]
  multi_select: boolean
  allow_free_text: boolean
  /** 后端等待超时秒数（超时后模型自行继续，卡片应提示失效） */
  timeout_seconds: number
}

/**
 * 等待回答期间的保活心跳（约 15 秒一次），无业务含义，静默忽略。
 */
export interface StreamHeartbeatEvent {
  type: 'heartbeat'
}

/**
 * 流式过程中出错。流一旦开始就无法再改 HTTP 状态码，所以错误走事件而非信封 JSON。
 */
export interface StreamErrorEvent {
  type: 'error'
  /** 上游/路由层错误携带错误码；agent 内部的截断等提示可能只有 message */
  code?: number
  message: string
}

/**
 * 所有 SSE 事件的联合类型，判别字段为 `type`。
 *
 * 后端用无 `event:` 名的单行 `data:`，靠 JSON 内的 `type` 分流；
 * 终止标记 `data: [DONE]` 由 readSSE 内部消费，不会作为事件抛出。
 */
export type StreamEvent =
  | StreamSessionEvent
  | StreamDeltaEvent
  | StreamToolEvent
  | StreamNoticeEvent
  | StreamQuestionEvent
  | StreamHeartbeatEvent
  | StreamDoneEvent
  | StreamErrorEvent
