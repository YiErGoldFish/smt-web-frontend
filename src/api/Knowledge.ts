import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import { del, get, getBlob, getBlobWithProgress, post, request } from '@/api/request'
import { useUserInformationStore } from '@/stores/UserInformation'
import type { PageResult } from '@/types/api'

/** 知识库接口（见 API接口文档第十节） */

/** 知识库文件元数据 */
export interface KnowledgeFile {
  file_id: number
  filename: string
  filetype: string
  user: string
  username: string
  section: string
  file_class: string
  /** 后端已格式化的大小字符串（如 "1.2MB"，旧表 FileSize nvarchar(6) 契约） */
  size: string
  /** 上传时间；后端可能返回 null，前端加载时统一归一化为 '' */
  upload_time: string
}

/** GET /knowledge/files 文件列表（type 为查看视角：all/section/personal） */
export function getKnowledgeFiles(params: {
  type?: 'all' | 'section' | 'personal'
  keyword?: string
  page_number?: number
  page_size?: number
} = {}) {
  return get<PageResult<KnowledgeFile>>('/knowledge/files', params)
}

/** 上传元数据（上传人信息由后端从 Token 提取，前端只传课别与分类） */
export interface KnowledgeUploadMeta {
  section?: string
  file_class?: string
  /** 上传成功后是否通知本科室知识库成员（默认不通知） */
  notify_section?: boolean
}

/** POST /knowledge/files 整体上传（multipart），返回 data={file_id,filename,size}；
 * onProgress 可选，回调上传百分比（0-100） */
export function uploadKnowledgeFile(
  file: File,
  meta: KnowledgeUploadMeta = {},
  onProgress?: (percent: number) => void,
) {
  const form = new FormData()
  form.append('file', file)
  if (meta.section !== undefined) form.append('section', meta.section)
  if (meta.file_class !== undefined) form.append('file_class', meta.file_class)
  if (meta.notify_section !== undefined) form.append('notify_section', String(meta.notify_section))
  return request<{ file_id: number; filename: string; size: string }>({
    url: '/knowledge/files',
    method: 'POST',
    data: form,
    // 后端支持最大 2GB，适当放宽超时
    timeout: 600000,
    onUploadProgress: onProgress
      ? (e) => {
          if (e.total) onProgress(Math.round((e.loaded / e.total) * 100))
        }
      : undefined,
  })
}

/**
 * POST /knowledge/files/chunks 上传单个分片（见 10.3 第一步）
 * ⚠️ 表单字段名为驼峰（沿用旧 APP 契约）
 */
export function uploadKnowledgeChunk(chunk: Blob, fileId: string, chunkIndex: number, totalChunks: number) {
  const form = new FormData()
  form.append('chunk', chunk)
  form.append('fileId', fileId)
  form.append('chunkIndex', String(chunkIndex))
  form.append('totalChunks', String(totalChunks))
  return request<null>({
    url: '/knowledge/files/chunks',
    method: 'POST',
    data: form,
    timeout: 60000,
  })
}

/** POST /knowledge/files/{fileId}/complete 分片全部上传完后合并入库（上传人由后端从 Token 提取） */
export function completeKnowledgeUpload(
  fileId: string,
  body: {
    filename: string
    total_chunks: number
    section?: string
    file_class?: string
    notify_section?: boolean
  },
) {
  return post<{ file_id: number; filename: string; size: string }>(`/knowledge/files/${fileId}/complete`, body)
}

/** GET /knowledge/usage 个人使用信息（按 Token 工号统计）；旧表无法精确累加大小，仅返回文件数 */
export function getKnowledgeUsage() {
  return get<{ user: string; file_count: number }>('/knowledge/usage')
}

/** GET /knowledge/files/{fileId}/content 文件流下载（按表主键 ID 定位，响应带原始文件名）；
 * config 可透传 AbortSignal 等选项（统一预览组件用） */
export function downloadKnowledgeFile(fileId: number, config?: AxiosRequestConfig): Promise<AxiosResponse> {
  return getBlob(`/knowledge/files/${fileId}/content`, undefined, { timeout: 120000, ...config })
}

/** GET /knowledge/files/{fileId}/content 带进度的文件流下载（30分钟超时，支持最大2GB文件） */
export function downloadKnowledgeFileWithProgress(
  fileId: number,
  onProgress: (loaded: number, total: number) => void,
): Promise<AxiosResponse> {
  return getBlobWithProgress(`/knowledge/files/${fileId}/content`, undefined, onProgress, { timeout: 1800000 })
}

/**
 * 原生下载（浏览器直接流式写入磁盘，适合大文件，不会在内存堆积）
 *
 * 需要后端 GET /knowledge/files/{fileId}/download 接口支持从 query 参数 token 读取认证
 * （因为 <a> 标签无法设置 Authorization Header）。后端响应需带：
 *   - Content-Disposition: attachment; filename*=UTF-8''<URL编码文件名>
 *   - Content-Length: <文件字节数>  ← 让浏览器下载管理器显示真实进度和剩余时间
 *
 * 浏览器原生下载会显示下载管理器进度条，无需前端再画进度弹窗。
 */
export function downloadKnowledgeFileNative(fileId: number) {
  const token = useUserInformationStore().access_token
  const baseURL = import.meta.env.VITE_API_URL as string
  // encodeURIComponent 避免 token 中特殊字符破坏 URL
  const url = `${baseURL}/knowledge/files/${fileId}/download?token=${encodeURIComponent(token)}`
  const link = document.createElement('a')
  link.href = url
  // 不设 download 属性：让后端 Content-Disposition 决定文件名（正确处理中文）
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/** DELETE /knowledge/files/{fileId} 删除文件与元数据（仅上传人本人或管理员） */
export function deleteKnowledgeFile(fileId: number) {
  return del<null>(`/knowledge/files/${fileId}`)
}
