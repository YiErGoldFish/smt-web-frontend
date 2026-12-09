import { get, post, request } from '@/api/request'
import type { AxiosRequestConfig } from 'axios'

/** 消息类型 */
export type MessageType =
  | 'feedback'
  | 'reply'
  | 'status_change'
  | 'expiry'
  | 'announcement'
  | 'file_pack'
  | 'agent'
  | 'check'
  | 'check_ng'
  | 'sample'
  | 'glass'
  | 'knowledge'
  | 'appstore'
  | 'ict'
  | 'security'

/** 附件信息 */
export interface AttachmentInfo {
  id: string
  filename: string
  mime: string
  size: number
}

/** 消息项 */
export interface MessageItem {
  id: number
  msg_type: MessageType
  sender_userid: string | null
  sender_name: string | null
  title: string
  content: string | null
  attachments: AttachmentInfo[]
  ref_type: string | null
  ref_id: string | null
  status: string
  created_at: string
  updated_at: string | null
  read_at: string | null
}

/** 消息列表响应 */
export interface MessageListResponse {
  items: MessageItem[]
  total: number
  unread_count: number
}

/** 未读数响应 */
export interface UnreadCountResponse {
  count: number
}

/** 获取未读消息数 */
export function getUnreadCount() {
  return get<UnreadCountResponse>('/messages/unread-count')
}

/** 获取消息列表 */
export function getMessages(params?: {
  msg_type?: string
  unread_only?: boolean
  read_only?: boolean
  page?: number
  page_size?: number
}) {
  return get<MessageListResponse>('/messages', params)
}

/** 标记消息为已读 */
export function markAsRead(messageId: number) {
  return post<void>(`/messages/${messageId}/read`)
}

/** 标记所有消息为已读 */
export function markAllAsRead() {
  return post<{ count: number }>('/messages/read-all')
}

/** 更新反馈状态（管理员） */
export function updateFeedbackStatus(messageId: number, status: 'processing' | 'resolved') {
  return post<void>(`/messages/${messageId}/status`, { status })
}

/** 回复反馈（管理员） */
export function replyFeedback(messageId: number, data: { content: string; attachment_ids?: string[] }) {
  return post<void>(`/messages/${messageId}/reply`, data)
}

/** 上传附件 */
export function uploadAttachment(file: File) {
  const formData = new FormData()
  formData.append('file', file)
  return request<AttachmentInfo>({
    url: '/messages/attachments',
    method: 'POST',
    data: formData,
    timeout: 60000,
  })
}

/** 获取附件下载 URL */
export function getAttachmentUrl(attachmentId: string): string {
  return `${import.meta.env.VITE_API_URL}/messages/attachments/${attachmentId}`
}

/** 广播公告（仅管理员） */
export function broadcast(data: { title: string; content: string; is_pinned?: boolean }) {
  return post<{ message_id: number }>('/messages/broadcast', data)
}
