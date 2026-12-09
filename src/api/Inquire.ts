import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import { get, getBlob, request } from '@/api/request'
import type { PageResult } from '@/types/api'
import type { information_record } from '@/types/inquire'

/** 一键查询条件参数（全部可选，见 API接口文档 4.1） */
export interface InquiryQuery {
  /** 按 LOTID 精确查询 */
  id?: string
  /** 工作时间下界 */
  btime?: string
  /** 工作时间上界 */
  etime?: string
  station?: string
  type?: string
  page_number?: number
  page_size?: number
}

/** POST /inquiries/search 条件查询（请求体承载条件），见 4.1 POST 变体。
 * 大批量 ID 用 POST：GET 把 id 拼在 URL 上，几十个 ID 就会触达长度上限被截断。 */
export function searchInquiryList(params: InquiryQuery = {}) {
  return request<PageResult<information_record>>({
    url: '/inquiries/search',
    method: 'POST',
    data: params,
    timeout: 60000,
  })
}

/** ID 文本文件解析结果（POST /inquiries/ids/parse） */
export interface ParsedInquiryIds {
  ids: string[]
  count: number
}

/** POST /inquiries/ids/parse 上传 .txt/.csv 解析 LOTID（UTF-8/GBK 自动识别、后端去重），见 4.4 */
export function parseInquiryIdFile(file: File) {
  const form = new FormData()
  form.append('file', file)
  return request<ParsedInquiryIds>({
    url: '/inquiries/ids/parse',
    method: 'POST',
    data: form,
    timeout: 60000,
  })
}

/** GET /inquiries/filters 筛选项（合并旧 sitekind/typekind），见 4.2 */
export function getInquiryFilters() {
  return request<{ file_types: string[]; site_types: string[] }>({
    url: '/inquiries/filters',
    method: 'GET',
    timeout: 30000,
  })
}

/** GET /inquiries/{id} 单条详情，不存在返回 404（见 4.3） */
export function getInquiryDetail(id: string) {
  return get<information_record>(`/inquiries/${id}`)
}

/**
 * GET /files 访问/下载单个文件（见 5.1）
 * @param download true 附件下载（默认）；false 在线预览（自动检测 MIME）
 * @param config 可透传 AbortSignal 等选项（统一预览组件用）
 */
export function getFile(path: string, download = true, config?: AxiosRequestConfig): Promise<AxiosResponse> {
  return getBlob('/files', { path, download }, { timeout: 60000, ...config })
}

/** GET /files/markdown/{name} 读取 Markdown 内容，name 不含 .md 后缀（见 5.5） */
export function getMarkdown(name: string) {
  return request<string>({ url: `/files/markdown/${name}`, method: 'GET' })
}

/** 超阈值批量下载转后台打包时 202 返回的数据 */
export interface PackJobCreated {
  job_id: string
  total_files: number
  total_bytes: number
}

/** 打包任务状态（GET /files/jobs/{jobId}） */
export interface PackJobStatus {
  job_id: string
  status: 'pending' | 'packing' | 'ready' | 'failed'
  total_files: number
  packed_files: number
  skipped_files: number
  total_bytes: number
  zip_name: string
  zip_size: number | null
  error: string | null
  created_at: string
  ready_at: string | null
  expires_at: string | null
}

/** 查询打包任务状态与进度（仅发起人可见） */
export function getPackJob(jobId: string) {
  return get<PackJobStatus>(`/files/jobs/${jobId}`)
}

/** 打包产物下载地址（fetch 带 Authorization 头使用） */
export function getPackJobDownloadUrl(jobId: string): string {
  return `${import.meta.env.VITE_API_URL}/files/jobs/${jobId}/download`
}
