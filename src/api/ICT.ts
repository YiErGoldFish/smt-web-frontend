import type { AxiosResponse } from 'axios'
import { get, getBlob, request } from '@/api/request'

/** ICT 标准信息接口（见 API接口文档第九节） */

/** 分页列表响应 */
export interface IctStandardsPage {
  total: number
  items: Record<string, unknown>[]
}

/** GET /ict/standards 分页查询标准信息，data = { total, items: [...] } */
export function getIctStandards(params?: {
  model?: string
  station?: string
  page_number?: number
  page_size?: number
}) {
  return get<IctStandardsPage>('/ict/standards', params)
}

/** GET /ict/standards/export 导出 Excel 文件流（newdata.xlsx），无数据返回 404 */
export function exportIctStandards(model?: string, station?: string): Promise<AxiosResponse> {
  return getBlob('/ict/standards/export', { model, station }, { timeout: 30000 })
}

/** 上传响应：data = { user, model, station, cover, imported, removed } */
export interface IctImportResult {
  user: string
  model: string
  station: string
  cover: boolean
  imported: number
  removed: number
}

/**
 * POST /ict/standards 上传文件（multipart），支持 DCL/TXT/Excel
 * @param cover true 时先清该 model+station 旧数据；上传完成后自动发邮件通知
 */
export function importIctStandards(file: File, user: string, model: string, station: string, cover = false) {
  const form = new FormData()
  form.append('file', file)
  form.append('user', user)
  form.append('cover', String(cover))
  form.append('model', model)
  form.append('station', station)
  return request<IctImportResult>({
    url: '/ict/standards',
    method: 'POST',
    data: form,
    timeout: 30000,
  })
}

/** GET /ict/models 现存机种列表（去重排序的字符串数组） */
export function getIctModels() {
  return get<string[]>('/ict/models')
}

/** GET /ict/filters 筛选项配置（从 .env 读取），data = { stations: [...] } */
export function getIctFilters() {
  return get<{ stations: string[] }>('/ict/filters')
}

/** DELETE /ict/standards/{model}/{station}?user= 删除指定机种+站点标准，data={removed:n}；完成后自动发邮件 */
export function deleteIctStandards(model: string, station: string, user?: string) {
  return request<{ removed: number }>({
    url: `/ict/standards/${model}/${station}`,
    method: 'DELETE',
    params: user ? { user } : undefined,
  })
}
