import type { AxiosResponse } from 'axios'
import { del, get, getBlob, post, request } from '@/api/request'
import type { PageResult } from '@/types/api'
import type {
  AppCreateResult,
  AppInformation,
  AppLatestInfo,
  AppVersion,
  AppVersionCreateResult,
} from '@/types/appstore'

/**
 * 应用商店模块接口（见 API接口文档第十二节）
 * ⚠️ 整组目前为 501 占位（待 AppStore 表与存储目录就绪），契约已固化
 */

/** 支持的文件格式白名单（见 12.8，不含点的扩展名） */
export const APP_FILE_EXTENSIONS = ['exe', 'apk', 'zip', '7z']

/** GET /appstore/apps 应用列表 + 分页（type：all 全部 / personal 我上传的） */
export function getAppList(params: {
  type?: string
  keyword?: string
  page_number?: number
  page_size?: number
} = {}) {
  return get<PageResult<AppInformation>>('/appstore/apps', params)
}

/** POST /appstore/apps 上传新应用（multipart，上传人由后端从 Token 提取）；
 * onProgress 可选，回调上传百分比（0-100，整体上传路径） */
export function createApp(
  file: File,
  form: { name: string; version: string; version_info?: string; description?: string },
  onProgress?: (percent: number) => void,
) {
  const data = new FormData()
  data.append('file', file)
  data.append('name', form.name)
  data.append('version', form.version)
  if (form.version_info) data.append('version_info', form.version_info)
  if (form.description) data.append('description', form.description)
  // 安装包体积大，上传不设超时
  return request<AppCreateResult>({
    url: '/appstore/apps',
    method: 'POST',
    data,
    timeout: 0,
    onUploadProgress: onProgress
      ? (e) => {
          if (e.total) onProgress(Math.round((e.loaded / e.total) * 100))
        }
      : undefined,
  })
}

/**
 * POST /appstore/apps/chunks 上传新应用的单个分片（大文件分片方案，与知识库同构）
 * ⚠️ 表单字段名为驼峰（沿用知识库契约）
 */
export function uploadAppChunk(chunk: Blob, fileId: string, chunkIndex: number, totalChunks: number) {
  const form = new FormData()
  form.append('chunk', chunk)
  form.append('fileId', fileId)
  form.append('chunkIndex', String(chunkIndex))
  form.append('totalChunks', String(totalChunks))
  return request<null>({
    url: '/appstore/apps/chunks',
    method: 'POST',
    data: form,
    timeout: 60000,
  })
}

/** POST /appstore/apps/chunks/{fileId}/complete 分片全部上传完后合并并创建新应用（上传人由后端从 Token 提取） */
export function completeAppUpload(
  fileId: string,
  body: {
    filename: string
    total_chunks: number
    name: string
    version: string
    version_info?: string
    description?: string
  },
) {
  return post<AppCreateResult>(`/appstore/apps/chunks/${fileId}/complete`, body)
}

/** POST /appstore/apps/{appId}/versions 上传新版本（版本号需大于当前最新）；
 * onProgress 可选，回调上传百分比（0-100，整体上传路径） */
export function createAppVersion(
  appId: number,
  file: File,
  form: { version: string; version_info?: string },
  onProgress?: (percent: number) => void,
) {
  const data = new FormData()
  data.append('file', file)
  data.append('version', form.version)
  if (form.version_info) data.append('version_info', form.version_info)
  return request<AppVersionCreateResult>({
    url: `/appstore/apps/${appId}/versions`,
    method: 'POST',
    data,
    timeout: 0,
    onUploadProgress: onProgress
      ? (e) => {
          if (e.total) onProgress(Math.round((e.loaded / e.total) * 100))
        }
      : undefined,
  })
}

/** POST /appstore/apps/{appId}/versions/chunks 上传新版本的单个分片（先确认应用存在） */
export function uploadAppVersionChunk(
  appId: number,
  chunk: Blob,
  fileId: string,
  chunkIndex: number,
  totalChunks: number,
) {
  const form = new FormData()
  form.append('chunk', chunk)
  form.append('fileId', fileId)
  form.append('chunkIndex', String(chunkIndex))
  form.append('totalChunks', String(totalChunks))
  return request<null>({
    url: `/appstore/apps/${appId}/versions/chunks`,
    method: 'POST',
    data: form,
    timeout: 60000,
  })
}

/** POST /appstore/apps/{appId}/versions/chunks/{fileId}/complete 分片全部上传完后合并并创建新版本 */
export function completeAppVersionUpload(
  appId: number,
  fileId: string,
  body: { filename: string; total_chunks: number; version: string; version_info?: string },
) {
  return post<AppVersionCreateResult>(`/appstore/apps/${appId}/versions/chunks/${fileId}/complete`, body)
}

/** GET /appstore/apps/{appId}/versions 版本迭代历史（按上传时间倒序） */
export function getAppVersions(appId: number, params: { page_number?: number; page_size?: number } = {}) {
  return get<PageResult<AppVersion>>(`/appstore/apps/${appId}/versions`, params)
}

/** GET /appstore/apps/{appId}/download?version= 下载指定版本（缺省最新，文件流） */
export function downloadApp(appId: number, version?: string): Promise<AxiosResponse> {
  return getBlob(
    `/appstore/apps/${appId}/download`,
    version ? { version } : undefined,
    { timeout: 0 },
  )
}

/** GET /appstore/apps/{appId}/latest 检查更新（免登录，供客户端软件调用，见 12.7） */
export function getAppLatest(appId: number) {
  return get<AppLatestInfo>(`/appstore/apps/${appId}/latest`)
}

/** DELETE /appstore/apps/{appId} 删除应用及全部版本（仅上传人或管理员） */
export function deleteApp(appId: number) {
  return del<null>(`/appstore/apps/${appId}`)
}

/** DELETE /appstore/apps/{appId}/versions/{versionId} 删除单个版本（仅上传人或管理员） */
export function deleteAppVersion(appId: number, versionId: number) {
  return del<null>(`/appstore/apps/${appId}/versions/${versionId}`)
}
