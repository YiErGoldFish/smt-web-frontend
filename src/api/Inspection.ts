import { del, get, post, put } from '@/api/request'
import type { PageResult } from '@/types/api'

/**
 * 日常点检接口（见 API接口文档第十一节）
 * 读接口与提交记录免登录；检查项/步骤的写操作需管理员 token（非管理员返回 403）
 */

/** 点检步骤 */
export interface InspectionStep {
  id: string
  step_name: string
  step_order: number
  sample_image_url?: string
  key_points?: string
  check_standard?: string
}

/** 检查项（含步骤） */
export interface InspectionItem {
  id: string
  name: string
  description?: string
  sort_order: number
  /** 1=启用 / 0=禁用 */
  status: number
  steps: InspectionStep[]
}

/** GET /inspections Web 端点检记录列表（见 11.1） */
export function getInspectionRecords() {
  return get<any[]>('/inspections')
}

/** GET /inspection-items 所有检查项含步骤（见 11.1） */
export function getInspectionItems() {
  return get<PageResult<InspectionItem>>('/inspection-items')
}

/** GET /inspection-items/{itemId}/steps 检查项步骤（按 step_order 排序），见 11.1 */
export function getInspectionSteps(itemId: string) {
  return get<InspectionStep[]>(`/inspection-items/${itemId}/steps`)
}

/** 提交点检结果 Body（见 11.2） */
export interface InspectionRecordPayload {
  item_id: string
  employee_id: string
  /** 非空，每项必须含 step_id */
  results: ({ step_id: string } & Record<string, unknown>)[]
}

/** POST /inspection-records 提交点检结果（免登录，见 11.2） */
export function submitInspectionRecord(payload: InspectionRecordPayload) {
  return post<any>('/inspection-records', payload)
}

// ---- 以下管理类接口需管理员 token，非管理员返回 403（见 11.3）----

/** POST /inspection-items 创建检查项，初始 status=1 */
export function createInspectionItem(payload: { name: string; description?: string; sort_order?: number }) {
  return post<InspectionItem>('/inspection-items', payload)
}

/** PUT /inspection-items/{itemId} 更新检查项，只改传入字段 */
export function updateInspectionItem(
  itemId: string,
  payload: { name?: string; description?: string; sort_order?: number; status?: number },
) {
  return put<InspectionItem>(`/inspection-items/${itemId}`, payload)
}

/** DELETE /inspection-items/{itemId} 删除检查项及关联步骤 */
export function deleteInspectionItem(itemId: string) {
  return del<null>(`/inspection-items/${itemId}`)
}

/** POST /inspection-items/{itemId}/steps 添加步骤 */
export function createInspectionStep(
  itemId: string,
  payload: {
    step_name: string
    step_order?: number
    sample_image_url?: string
    key_points?: string
    check_standard?: string
  },
) {
  return post<InspectionStep>(`/inspection-items/${itemId}/steps`, payload)
}

/** PUT /inspection-steps/{stepId} 更新步骤（stepId 全局唯一定位） */
export function updateInspectionStep(
  stepId: string,
  payload: {
    step_name?: string
    step_order?: number
    sample_image_url?: string
    key_points?: string
    check_standard?: string
  },
) {
  return put<InspectionStep>(`/inspection-steps/${stepId}`, payload)
}

/** DELETE /inspection-steps/{stepId} 删除步骤 */
export function deleteInspectionStep(stepId: string) {
  return del<null>(`/inspection-steps/${stepId}`)
}
