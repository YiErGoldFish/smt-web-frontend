import type { AxiosResponse } from 'axios'
import { del, get, getBlob, patch, post, request } from '@/api/request'
import type { PageResult } from '@/types/api'
import type { GlassCreateResult, GlassImportResult, GlassInformation, GlassStatistics, GlassWarehouse } from '@/types/glass'

/**
 * 玻璃模块接口（见 API接口文档第七节）
 * ⚠️ 整组目前为 501 占位（待 Glass 数据表迁移），契约已固化，可先联调参数校验与错误处理
 */

/** 玻璃登记 Body（GlassCreate，见 7.3） */
export interface GlassCreate {
  /** 玻璃编码（必填，6 位，唯一） */
  code_id: string
  model?: string
  panel_id?: string
  panel_describe?: string
  storage?: string
  /** 数量，缺省 1（范围 1~99），>1 时按"条码-序号"派生多条 */
  number?: number
  /** 初始状态（0~5），缺省 0 待入库；传 1 可直接登记为在库 */
  state?: number
  /** 操作人工号（≤8），免登录模块通过参数传入 */
  user_id?: string
  /** 课别（≤8） */
  section?: string
}

/** 状态流转 action（见 7.3） */
export type GlassAction = 'apply' | 'scrap' | 'approve' | 'reject' | 'check_in' | 'check_out'

/** 状态流转 Body（GlassTransition，见 7.4） */
export interface GlassTransition {
  action: GlassAction
  /** 操作人工号（apply/check_in/check_out 必填） */
  user_id?: string
  /** 审核意见（approve/reject 可选） */
  choice?: string
}

/** GET /glasses 列表 + 分页 */
export function getGlassList(params: { type?: string; page_number?: number; page_size?: number } = {}) {
  return get<PageResult<GlassInformation>>('/glasses', params)
}

/** POST /glasses 登记，成功返回 data = { code_ids, count } */
export function createGlass(payload: GlassCreate) {
  return post<GlassCreateResult>('/glasses', payload)
}

/** GET /glasses/{codeId} 单条详情 */
export function getGlassDetail(codeId: string) {
  return get<GlassInformation>(`/glasses/${codeId}`)
}

/** PATCH /glasses/{codeId} 状态流转（合并旧 apply/scrap/pass/in/out 五个接口） */
export function transitionGlass(codeId: string, payload: GlassTransition) {
  return patch<GlassInformation>(`/glasses/${codeId}`, payload)
}

/** DELETE /glasses/{codeId} 删除 */
export function deleteGlass(codeId: string) {
  return del<null>(`/glasses/${codeId}`)
}

/** GET /glasses/statistics 各状态玻璃数量统计（见 7.5） */
export function getGlassStatistics() {
  return get<GlassStatistics>('/glasses/statistics')
}

/** GET /glasses/warehouses 仓库信息（按储位汇总，见 7.6） */
export function getGlassWarehouses() {
  return get<GlassWarehouse[]>('/glasses/warehouses')
}

/** GET /glasses/template 下载导入模板（文件流） */
export function downloadGlassTemplate(): Promise<AxiosResponse> {
  return getBlob('/glasses/template', undefined, { timeout: 30000 })
}

/** POST /glasses/import Excel 导入（multipart：file、user），返回 { imported, skipped, skipped_ids } */
export function importGlasses(file: File, user: string) {
  const form = new FormData()
  form.append('file', file)
  form.append('user', user)
  return request<GlassImportResult>({
    url: '/glasses/import',
    method: 'POST',
    data: form,
    timeout: 30000,
  })
}
