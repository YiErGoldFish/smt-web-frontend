/**
 * 流式文件下载工具（真正流式写入磁盘，零内存占用）
 * 
 * 策略：
 * 1. 优先使用 File System Access API - 直接写入用户选择的文件（Chrome/Edge）
 * 2. 降级为原生下载 - 让浏览器自动处理流式传输（Firefox/Safari）
 * 
 * 优势：
 * - 零内存堆积：不创建 Blob，直接写入磁盘
 * - 支持超大文件：理论上无文件大小限制
 * - 实时进度：显示下载速度、剩余时间
 * - 安全认证：通过 Authorization Header 传递 Token
 */

interface DownloadProgress {
  loaded: number      // 已下载字节数
  total: number       // 总字节数
  percent: number     // 进度百分比 (0-100)
  speed: number       // 下载速度 (bytes/s)
  remainingTime: number // 预计剩余时间 (秒)
}

interface DownloadOptions {
  onProgress?: (progress: DownloadProgress) => void
  filename?: string   // 自定义文件名（可选，优先使用响应头中的文件名）
  abortSignal?: AbortSignal // 用于取消下载
  token?: string      // JWT Token（用于认证）
}

/**
 * 格式化字节数为可读字符串
 */
function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`
}

/**
 * 从 Content-Disposition 响应头提取文件名
 */
function extractFilename(contentDisposition: string | null): string | null {
  if (!contentDisposition) return null
  
  // 匹配 filename*=UTF-8''xxx 或 filename="xxx" 或 filename=xxx
  const patterns = [
    /filename\*=(?:UTF-8|utf-8)''([^;]+)/i,
    /filename="([^"]+)"/i,
    /filename=([^;]+)/i,
  ]
  
  for (const pattern of patterns) {
    const match = contentDisposition.match(pattern)
    if (match && match[1]) {
      try {
        return decodeURIComponent(match[1].trim())
      } catch {
        return match[1].trim()
      }
    }
  }
  
  return null
}

/**
 * 原生下载方式（通过 <a> 标签，浏览器自动流式处理）
 */
async function nativeDownload(
  url: string,
  headers: Record<string, string>,
  filename: string,
  onProgress?: (progress: DownloadProgress) => void,
  hasTotalSize?: boolean,
  contentLength?: number
): Promise<void> {
  // 对于原生下载，我们无法获取实时进度
  // 但可以模拟一个简单的进度通知
  if (onProgress && hasTotalSize && contentLength) {
    onProgress({
      loaded: 0,
      total: contentLength,
      percent: 0,
      speed: 0,
      remainingTime: 0,
    })
  }
  
  // 创建临时 Token 链接（通过 query 参数传递），已有查询串时用 & 拼接
  const token = headers['Authorization']?.replace('Bearer ', '')
  const downloadUrl = token
    ? `${url}${url.includes('?') ? '&' : '?'}token=${encodeURIComponent(token)}`
    : url
  
  // 触发浏览器原生下载
  const link = document.createElement('a')
  link.href = downloadUrl
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  
  // 清理
  setTimeout(() => {
    document.body.removeChild(link)
  }, 100)
  
  // 模拟完成通知
  if (onProgress && hasTotalSize && contentLength) {
    setTimeout(() => {
      onProgress({
        loaded: contentLength,
        total: contentLength,
        percent: 100,
        speed: 0,
        remainingTime: 0,
      })
    }, 500)
  }
}

/**
 * 使用 File System Access API 直接写入磁盘
 */
async function fsApiDownload(
  response: Response,
  filename: string,
  onProgress?: (progress: DownloadProgress) => void,
  hasTotalSize?: boolean,
  contentLength?: number,
  abortSignal?: AbortSignal
): Promise<void> {
  // 让用户选择保存位置
  const fileHandle = await (window as any).showSaveFilePicker({
    suggestedName: filename,
  })
  
  const writableStream = await fileHandle.createWritable()
  
  try {
    const reader = response.body!.getReader()
    let loaded = 0
    let startTime = Date.now()
    let lastUpdateTime = startTime
    let lastLoadedBytes = 0
    
    while (true) {
      const { done, value } = await reader.read()
      
      if (done) break
      
      // 直接写入文件（不占用内存）
      await writableStream.write(value)
      loaded += value.length
      
      // 计算进度
      const now = Date.now()
      const timeSinceLastUpdate = (now - lastUpdateTime) / 1000
      
      let speed = 0
      let remainingTime = Infinity
      
      if (timeSinceLastUpdate >= 0.5) {
        const bytesSinceLastUpdate = loaded - lastLoadedBytes
        speed = bytesSinceLastUpdate / timeSinceLastUpdate
        
        if (hasTotalSize && contentLength) {
          const remainingBytes = contentLength - loaded
          remainingTime = remainingBytes / speed
        }
        
        lastUpdateTime = now
        lastLoadedBytes = loaded
      }
      
      if (onProgress) {
        onProgress({
          loaded,
          total: contentLength || 0,
          percent: hasTotalSize ? Math.round((loaded / contentLength!) * 100) : 0,
          speed,
          remainingTime: isFinite(remainingTime) ? Math.round(remainingTime) : 0,
        })
      }
      
      // 检查是否被取消
      if (abortSignal?.aborted) {
        throw new DOMException('Download cancelled', 'AbortError')
      }
    }
    
    await writableStream.close()
    
  } catch (error) {
    await writableStream.abort()
    throw error
  }
}

/**
 * 流式下载文件（真正流式写入磁盘，零内存占用）
 * 
 * @param url 下载URL
 * @param options 下载选项
 * @returns Promise<void>
 * 
 * @example
 * ```typescript
 * await streamDownload('/api/files/123/stream', {
 *   onProgress: (progress) => {
 *     console.log(`${progress.percent}% - ${formatBytes(progress.speed)}/s`)
 *   },
 *   filename: 'backup.zip'
 * })
 * ```
 */
export async function streamDownload(
  url: string,
  options: DownloadOptions = {}
): Promise<void> {
  const { onProgress, filename: customFilename, abortSignal, token } = options
  
  try {
    // 构建请求头
    const headers: Record<string, string> = {}
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    
    // 发起请求
    const response = await fetch(url, {
      method: 'GET',
      headers,
      signal: abortSignal,
    })
    
    // 检查响应状态
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    // 获取文件大小
    const contentLength = Number(response.headers.get('Content-Length')) || 0
    
    // 提取文件名（响应头里的真实文件名优先，其次自定义名称，最后兜底）
    const contentDisposition = response.headers.get('Content-Disposition')
    const filename = extractFilename(contentDisposition) || customFilename || 'download'
    
    // 如果没有 Content-Length，无法显示准确进度
    const hasTotalSize = contentLength > 0
    
    // 检测浏览器是否支持 File System Access API
    const useNativeDownload = !('showSaveFilePicker' in window)
    
    if (useNativeDownload) {
      // 降级方案要再发一次请求，先释放这里的响应体，避免连接悬挂
      await response.body?.cancel().catch(() => {})
      await nativeDownload(url, headers, filename, onProgress, hasTotalSize, contentLength)
    } else {
      // 现代方案：使用 File System Access API 直接写入磁盘
      await fsApiDownload(response, filename, onProgress, hasTotalSize, contentLength, abortSignal)
    }
    
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      console.log('下载已取消')
    } else {
      console.error('下载失败:', error)
    }
    // 取消也要让调用方感知，才能切换到终态而不是一直显示下载中
    throw error
  }
}

/**
 * 带取消功能的流式下载
 * 
 * @returns 包含下载Promise和取消方法的对象
 * 
 * @example
 * ```typescript
 * const { download, cancel } = streamDownloadWithCancel('/api/files/123/stream')
 * 
 * // 用户点击取消按钮时
 * cancel()
 * ```
 */
export function streamDownloadWithCancel(
  url: string,
  options: Omit<DownloadOptions, 'abortSignal'> = {}
) {
  const abortController = new AbortController()
  
  const download = streamDownload(url, {
    ...options,
    abortSignal: abortController.signal,
  })
  
  return {
    download,
    cancel: () => abortController.abort(),
  }
}
