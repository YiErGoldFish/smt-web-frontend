/**
 * SSE 流读取器
 *
 * 后端约定：无 `event:` 名的单行 `data:`，靠 JSON 内的 `type` 字段分流，
 * 终止标记为 `data: [DONE]`。解析只需处理一种行格式。
 */

/**
 * 读取一个 SSE 响应流，把每个事件解析后交给回调
 *
 * 遇到 `data: [DONE]` 或流结束时正常返回；被 abort 时由调用方捕获 AbortError。
 *
 * @param res fetch 得到的响应，调用方需已确认 content-type 是 text/event-stream
 * @param onEvent 每个事件对象的回调
 */
export async function readSSE(res: Response, onEvent: (event: any) => void): Promise<void> {
  if (!res.body) {
    throw new Error('响应没有可读的流')
  }

  const reader = res.body.getReader()
  // stream: true 是关键——中文 UTF-8 占三字节，chunk 边界截断会解出乱码。
  // 置为 true 时 decoder 会把不完整的字节序列留到下一次 decode 拼接。
  const decoder = new TextDecoder('utf-8')
  let buf = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buf += decoder.decode(value, { stream: true })

      const lines = buf.split('\n')
      // 最后一段可能是不完整的行，留到下一轮拼接
      buf = lines.pop() ?? ''

      for (const line of lines) {
        if (!dispatchLine(line, onEvent)) return
      }
    }

    // 冲刷 decoder 中残留的字节，并处理末尾未换行的最后一行
    buf += decoder.decode()
    if (buf) dispatchLine(buf, onEvent)
  } finally {
    // 提前 return（收到 [DONE]）或被 abort 时主动取消底层流，避免连接悬挂；
    // 流已自然结束时 cancel 是空操作
    await reader.cancel().catch(() => {})
    reader.releaseLock()
  }
}

/**
 * 解析单行 SSE 文本
 *
 * @returns false 表示收到 [DONE]，调用方应停止读取
 */
function dispatchLine(line: string, onEvent: (event: any) => void): boolean {
  const trimmed = line.trim()
  if (!trimmed.startsWith('data:')) return true

  const payload = trimmed.slice(5).trim()
  if (payload === '[DONE]') return false

  try {
    onEvent(JSON.parse(payload))
  } catch {
    // 半包或脏数据跳过，不中断整条流
  }
  return true
}
