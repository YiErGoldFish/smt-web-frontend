import type { AxiosResponse } from 'axios'
import { del, get, getBlob, patch, post, request } from '@/api/request'

/** 点检记录新增/更新 Body（字段全部可选，见 API接口文档 6.3/6.4） */
export interface SamplePayload {
  model?: string
  sn?: string
  station?: string
  result?: string
  btime?: string
  etime?: string
  owner?: string
  state?: string
  warningtime?: number
  vtime?: string
  section?: string
  adder?: string
}

/** 点检记录（含 ID，后端返回字段以实际为准） */
export interface SampleRecord extends SamplePayload {
  id: number
}

/** 到期提醒条目：点检记录 + 剩余天数与状态（见 6.7） */
export interface ExpiringSampleItem extends SampleRecord {
  /** 剩余天数，负数已过期；未设置/解析不了有效期时为 null（仅 all/section 视图返回此类记录） */
  remaining_days: number | null
  status: '已过期' | '即将到期' | '正常' | '未设置'
}

/** 到期提醒视图类型（见 6.7）：all 全部课别全部记录 / section 指定课别全部记录 / warning 仅告警 */
export type ExpiringViewType = 'all' | 'section' | 'warning'

/** GET /samples/expiring 到期提醒汇总（见 6.7） */
export interface ExpiringSummary {
  expired_count: number
  expiring_count: number
  items: ExpiringSampleItem[]
}

/**
 * GET /samples/expiring 到期提醒列表（见 6.7）
 * @param type 视图类型，默认 warning（仅告警记录）
 * @param section 课别，缺省时后端自动取当前登录用户课别；type=all 时忽略
 * @param days 全局默认提醒阈值，仅对未设置 warningtime 的记录生效（默认 30）
 */
export function getExpiringSamples(type: ExpiringViewType = 'warning', section?: string, days?: number) {
  return get<ExpiringSummary>('/samples/expiring', { type, section, days })
}

/** GET /samples 点检记录列表，section 缺省时自动取当前登录用户课别（见 6.1） */
export function getSampleList(section?: string) {
  return get<SampleRecord[]>('/samples', { section })
}

/** GET /samples/{sampleId} 单条详情，不存在返回 404（见 6.2） */
export function getSampleDetail(sampleId: number | string) {
  return get<SampleRecord>(`/samples/${sampleId}`)
}

/** POST /samples 新增，section/adder 不传时用登录用户信息补全（见 6.3） */
export function createSample(payload: SamplePayload) {
  return post<SampleRecord>('/samples', payload)
}

/** PATCH /samples/{sampleId} 更新，只改传入字段（见 6.4） */
export function updateSample(sampleId: number | string, payload: SamplePayload) {
  return patch<SampleRecord>(`/samples/${sampleId}`, payload)
}

/** DELETE /samples/{sampleId} 删除（见 6.5） */
export function deleteSample(sampleId: number | string) {
  return del<null>(`/samples/${sampleId}`)
}

/** POST /samples/import Excel 导入（multipart），返回 data={inserted_count,user,section}（见 6.6） */
export function importSamples(file: File, user: string, section: string) {
  const form = new FormData()
  form.append('file', file)
  form.append('user', user)
  form.append('section', section)
  return request<{ inserted_count: number; user: string; section: string }>({
    url: '/samples/import',
    method: 'POST',
    data: form,
    // 不手动设置 Content-Type，由 axios 自动补充 multipart boundary
    timeout: 30000,
  })
}

/** GET /samples/export 导出 Excel 文件流（见 6.6） */
export function exportSamples(section?: string): Promise<AxiosResponse> {
  return getBlob('/samples/export', { section }, { timeout: 30000 })
}

/** GET /samples/template 下载导入模板（见 6.6） */
export function downloadSampleTemplate(): Promise<AxiosResponse> {
  return getBlob('/samples/template', undefined, { timeout: 30000 })
}
