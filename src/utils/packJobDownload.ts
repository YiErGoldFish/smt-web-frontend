import type { AxiosResponse } from 'axios'
import { downloadWithProgress } from '@/utils/downloadWithProgress'
import { refreshAccessToken } from '@/api/request'
import { getPackJobDownloadUrl } from '@/api/Inquire'
import { useUserInformationStore } from '@/stores/UserInformation'

/** 后台打包产物下载：带 Authorization 头拉取，401 时换新 token 重试一次 */
async function fetchPackJob(url: string): Promise<Response> {
  const send = (token: string) => fetch(url, { headers: { Authorization: `Bearer ${token}` } })
  let response = await send(useUserInformationStore().access_token)
  if (response.status === 401) {
    response = await send(await refreshAccessToken())
  }
  if (!response.ok || !response.body) {
    // 失败时后端返回信封 JSON，透出真实原因（未完成后/失败/已过期清理）
    let message = `下载失败（HTTP ${response.status}）`
    try {
      const body = await response.json()
      if (body?.message) message = body.message
    } catch {
      /* 非 JSON 响应，保留默认提示 */
    }
    throw new Error(message)
  }
  return response
}

/**
 * 后台打包产物下载：fetch 流式读取 + 进度弹窗。
 * 产物有 Content-Length，进度条能显示真实百分比。
 * 用户可能隔很久才从消息中心回来下载，access token 已过期，故 401 自动续期。
 * 支持 File System Access API 的浏览器边下边写盘，避免大包整包进内存；
 * 该接口只认 Authorization 头（不支持 ?token=），因此不能走 <a> 原生下载。
 */
export function downloadPackJobWithProgress(jobId: string, fallbackName = 'batch_files.zip') {
  const canSaveToDisk = 'showSaveFilePicker' in window
  return downloadWithProgress(async (onProgress) => {
    const url = getPackJobDownloadUrl(jobId)

    if (canSaveToDisk) {
      // 先让用户选保存位置（需要用户手势），再开始下载
      const handle = await (window as unknown as {
        showSaveFilePicker: (options: { suggestedName: string }) => Promise<FileSystemFileHandle>
      }).showSaveFilePicker({ suggestedName: fallbackName })
      const writable = await handle.createWritable()
      try {
        const response = await fetchPackJob(url)
        const total = Number(response.headers.get('Content-Length')) || 0
        const reader = response.body!.getReader()
        let loaded = 0
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          await writable.write(value)
          loaded += value.length
          onProgress(loaded, total)
        }
        await writable.close()
        return
      } catch (error) {
        await writable.abort().catch(() => {})
        throw error
      }
    }

    // 旧浏览器兜底：整包读入内存后交给浏览器下载
    const response = await fetchPackJob(url)
    const total = Number(response.headers.get('Content-Length')) || 0
    const reader = response.body!.getReader()
    const chunks: Uint8Array[] = []
    let loaded = 0
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      chunks.push(value)
      loaded += value.length
      onProgress(loaded, total)
    }
    const blob = new Blob(chunks as unknown as BlobPart[], { type: 'application/zip' })
    return {
      data: blob,
      headers: { 'content-disposition': response.headers.get('content-disposition') ?? '' },
    } as unknown as AxiosResponse
  }, fallbackName)
}
