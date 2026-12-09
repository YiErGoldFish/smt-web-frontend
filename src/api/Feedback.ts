import { post } from '@/api/request'

/** 反馈接口（改造后：落库 + 扇出管理员消息中心 + 邮件短通知） */

export type FeedbackType = 'feature' | 'bug' | 'other'

/** POST /feedback 提交反馈（标题/内容/类型/附件），反馈人信息由后端从 Token 提取 */
export function submitFeedback(data: {
  type: FeedbackType
  title: string
  content: string
  attachment_ids?: string[]
}) {
  return post<void>('/feedback', data)
}
