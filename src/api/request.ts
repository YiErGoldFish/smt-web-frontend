import axios from 'axios'
import type { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'
import { useUserInformationStore } from '@/stores/UserInformation'
import type { ApiResponse } from '@/types/api'

// 创建axios实例，用于发送HTTP请求
const instance = axios.create({
  // 基础URL，从环境变量中获取API地址（.env 的 VITE_API_URL，含 /api/v1 前缀）
  baseURL: import.meta.env.VITE_API_URL,
  // 请求超时默认5秒，文件上传/下载等长耗时接口请在单次请求 config 中覆盖 timeout
  timeout: 5000,
  // 设置默认请求头
  headers: {
    // 指定请求内容类型为JSON
    'Content-Type': 'application/json',
  },
})

// 添加请求拦截器
instance.interceptors.request.use(
  (config) => {
    // FormData 时删除默认 Content-Type，让浏览器自动设置 multipart/form-data 及 boundary
    if (config.data instanceof FormData) {
      config.headers['Content-Type'] = undefined
    }
    // 统一从 Pinia store 读取 token（store 初始化时已从 localStorage 恢复）
    const token = useUserInformationStore().access_token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error)
  },
)

// 是否正在刷新令牌，避免多个 401 并发触发多次 refresh
let refreshing: Promise<string> | null = null

// 权限不足提示去重：首屏并发请求同时 403 时只弹一次，避免连弹多条
const PERMISSION_DENIED_FALLBACK = '权限不足，请联系管理员开通权限'
let lastPermissionNotice = { message: '', at: 0 }

/**
 * 统一的权限不足提示（403 / code=1007）
 * 优先展示后端文案（含模块名与所需档位），路由守卫等场景可无参调用
 */
export function notifyPermissionDenied(message?: string) {
  const text = message?.trim() || PERMISSION_DENIED_FALLBACK
  const now = Date.now()
  if (text === lastPermissionNotice.message && now - lastPermissionNotice.at < 3000) return
  lastPermissionNotice = { message: text, at: now }
  ElMessage.error(text)
}

async function refreshToken(): Promise<string> {
  // refresh 端点通过 Cookie 携带 refresh_token，无需 Authorization 头
  const res = await instance.request<unknown, ApiResponse<{ token: string }>>({
    url: '/auth/refresh',
    method: 'POST',
    withCredentials: true,
    _retry: true,
  } as AxiosRequestConfig & { _retry?: boolean })
  const token = res.data.token
  const store = useUserInformationStore()
  store.setAccessToken(token)
  return token
}

/**
 * 刷新并返回新的 access token，多个并发调用共享同一次 refresh 请求
 *
 * 除响应拦截器内部使用外也导出：SSE 流式请求走原生 fetch，
 * 绕过了 axios 拦截器的 401 自动刷新，需要手动复用这套逻辑。
 */
export function refreshAccessToken(): Promise<string> {
  refreshing ??= refreshToken().finally(() => {
    refreshing = null
  })
  return refreshing
}

// 添加响应拦截器
instance.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    // 文件流响应（下载/导出）不带信封，直接透传给调用方处理
    if (response.config.responseType === 'blob') {
      return response
    }
    // 对响应数据做点什么
    const res = response.data
    if (res.code !== 200) {
      //业务错误，可统一弹窗提示，或交给调用方处理
      console.error(`[API Error]: ${res.message} [${res.code}]`)
      if (res.code === 1007) notifyPermissionDenied(res.message)
      return Promise.reject(new Error(res.message || 'Error'))
    }
    // 实际只返回信封值，方便后续取 data
    return response.data as any
  },
  async (error: AxiosError<ApiResponse>) => {
    const original = error.config as (AxiosRequestConfig & { _retry?: boolean }) | undefined
    // 登录/刷新接口的 401 是凭据错误本身（密码错误、refresh_token 失效），不是 token 过期，
    // 不能进刷新重放流程，否则密码错误也会被误报成令牌问题；登出仍走刷新以完成服务端撤销
    const url = original?.url ?? ''
    const isCredentialUrl = url.includes('/auth/login') || url.includes('/auth/refresh')
    if (error.response?.status === 401 && original && !original._retry && !isCredentialUrl) {
      original._retry = true
      try {
        const token = await refreshAccessToken()
        original.headers = { ...original.headers, Authorization: `Bearer ${token}` }
        return instance.request(original)
      } catch {
        // refresh 也失败：清理登录态并回登录页
        const store = useUserInformationStore()
        store.exit()
        if (window.location.pathname !== '/') {
          window.location.href = '/'
        }
      }
    }
    // 凭据类接口的错误透出后端信封消息（如"用户名或密码错误"），而非 axios 默认英文提示
    if (isCredentialUrl && error.response?.data?.message) {
      return Promise.reject(new Error(error.response.data.message))
    }
    // 对响应错误做点什么
    if (error.response) {
      // 请求已发出，但服务器响应状态码不在2xx范围内（data 可能不是 JSON，做可选访问）
      const status = error.response.status
      const message = error.response.data?.message ?? error.message
      // 权限不足统一兜底提示；下载等 blob 响应拿不到 message，走默认文案
      if (status === 403) notifyPermissionDenied(error.response.data?.message)
      console.error(`[HTTP ${status}]: ${message}`)
    }
    return Promise.reject(error)
  },
)

//通用请求方法
/**
 * 通用的请求函数，用于发送HTTP请求并返回响应数据
 * @param config - Axios请求配置对象
 * @returns 返回一个Promise，解析为信封 data 字段（类型 T）
 */
export function request<T = any>(config: AxiosRequestConfig): Promise<T> {
  // 第二个泛型声明拦截器实际返回的信封类型，这里提取 data 字段，直接返回 T
  return instance.request<unknown, ApiResponse<T>>(config).then((res) => res.data)
}

export function get<T = any>(url: string, params?: any): Promise<T> {
  return request<T>({
    url,
    method: 'GET',
    params,
  })
}

export function post<T = any>(url: string, data?: any): Promise<T> {
  return request<T>({
    url,
    method: 'POST',
    data,
  })
}

export function put<T = any>(url: string, data?: any): Promise<T> {
  return request<T>({
    url,
    method: 'PUT',
    data,
  })
}

export function patch<T = any>(url: string, data?: any): Promise<T> {
  return request<T>({
    url,
    method: 'PATCH',
    data,
  })
}

export function del<T = any>(url: string, data?: any): Promise<T> {
  return request<T>({
    url,
    method: 'DELETE',
    data,
  })
}

/**
 * 下载类请求：成功返回文件流，失败仍是信封 JSON
 * 响应拦截器对 responseType=blob 直接透传 AxiosResponse，由这里统一判别
 * @returns 完整 AxiosResponse，response.data 为文件 Blob
 */
export async function getBlob(
  url: string,
  params?: any,
  config?: AxiosRequestConfig,
): Promise<AxiosResponse> {
  const response = await instance.request<unknown, AxiosResponse>({
    url,
    method: 'GET',
    params,
    responseType: 'blob',
    ...config,
  })
  await assertNotEnvelope(response)
  return response
}

/**
 * 带进度的下载请求
 * @param url 请求地址
 * @param params 请求参数
 * @param onProgress 进度回调 (loaded, total) => void
 * @param config 其他配置
 */
export async function getBlobWithProgress(
  url: string,
  params: any,
  onProgress: (loaded: number, total: number) => void,
  config?: AxiosRequestConfig,
): Promise<AxiosResponse> {
  const response = await instance.request<unknown, AxiosResponse>({
    url,
    method: 'GET',
    params,
    responseType: 'blob',
    ...config,
    onDownloadProgress: (progressEvent) => {
      const loaded = progressEvent.loaded || 0
      const total = progressEvent.total || 0
      onProgress(loaded, total)
    },
  })
  await assertNotEnvelope(response)
  return response
}

async function assertNotEnvelope(response: AxiosResponse) {
  const contentType = String(response.headers['content-type'] ?? '')
  if (!contentType.includes('application/json')) return
  // .json 附件/预览本身也可能是 application/json，带附件头说明是真实文件
  const disposition = String(response.headers['content-disposition'] ?? '')
  if (disposition) return
  let body: unknown
  try {
    body = JSON.parse(await (response.data as Blob).text())
  } catch {
    return
  }
  // 仅把形如 {code, message} 的错误信封当作失败
  if (body && typeof body === 'object' && 'code' in body && 'message' in body) {
    throw new Error(String((body as ApiResponse).message || '下载失败'))
  }
}

/** 触发浏览器下载 Blob，文件名优先取响应头 Content-Disposition，其次取传入的默认名 */
export function downloadBlob(response: AxiosResponse, fallbackName: string) {
  const disposition = response.headers['content-disposition'] as string | undefined
  const matched = disposition?.match(/filename\*?=(?:UTF-8''|"?)([^";]+)"?/i)
  const filename = matched?.[1] ? decodeURIComponent(matched[1]) : fallbackName
  const blob = response.data as Blob
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  // 根据文件大小动态计算延迟，确保浏览器有足够时间将 Blob 写入磁盘
  // 最小 10 秒，每 MB 额外加 100ms（1.3GB ≈ 130 秒）
  const fileSizeMB = blob.size / (1024 * 1024)
  const delay = Math.max(10_000, Math.round(fileSizeMB * 100))
  setTimeout(() => {
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }, delay)
}
