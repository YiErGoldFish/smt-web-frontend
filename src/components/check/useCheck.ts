import { onScopeDispose, ref, shallowRef } from 'vue'
import { isAxiosError } from 'axios'
import { ElMessageBox } from 'element-plus'
import type { CheckErrorData, Page, PageQuery, Result, Step, StepInput } from '@/api/Check'

export function uuid(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  bytes[6] = (bytes[6]! & 0x0f) | 0x40
  bytes[8] = (bytes[8]! & 0x3f) | 0x80
  const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

export function errorInfo(error: unknown): { status?: number; message: string; data?: CheckErrorData } {
  if (isAxiosError<{ message?: string; code?: number; data?: CheckErrorData }>(error)) {
    const body = error.response?.data
    const status = error.response?.status
    const data = body?.data
    const fields = data?.field_errors?.map(item => `${item.field}：${item.message}`).join('；')
    let message = body?.message || error.message || '请求失败'
    if (status === 503) message = '点检服务暂不可用（可能尚未建表），请联系管理员。输入已保留，请稍后重试。'
    else if (status === 409) message = `${message}。存在并发修改或状态冲突，请核对最新数据；不会自动覆盖。`
    else if (status === 404) message = `${message}。资源不存在、图片已清理或新接口尚未部署。`
    else if (status === 403) message = '没有此操作权限，请刷新页面重新获取授权。'
    return { status, data, message: [message, fields].filter(Boolean).join('；') }
  }
  return { message: error instanceof Error ? error.message : '操作失败，请重试' }
}
export const errorText = (error: unknown) => errorInfo(error).message
export async function confirmAction(message: string): Promise<boolean> {
  try { await ElMessageBox.confirm(message, '请确认', { type: 'warning', confirmButtonText: '确认', cancelButtonText: '取消' }); return true }
  catch (error) { if (error === 'cancel' || error === 'close') return false; throw error }
}
export function dateOffset(days = 0): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date())
  const part = (name: string) => parts.find(p => p.type === name)!.value
  const date = new Date(`${part('year')}-${part('month')}-${part('day')}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}
export function formatTime(value: string | null | undefined): string {
  if (!value) return '—'
  return new Date(value).toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false })
}
export const resultLabels: Record<Result, string> = { pass: '合格', fail: '不合格', undetermined: '无法判断' }
export const resultType = (result: Result) => result === 'pass' ? 'success' : result === 'fail' ? 'danger' : 'warning'
export function stepInput(step: Step): StepInput {
  return { step_id: step.step_id, name: step.name.trim(), sop: step.sop.trim(), acceptance_criteria: step.acceptance_criteria.trim(), standard_image_ids: [...step.standard_image_ids], min_photo_count: step.min_photo_count }
}
export function validateDateRange(dates: string[] | null | undefined, max = 366): [string, string] {
  if (!dates?.[0] || !dates[1]) throw new Error('请选择完整日期范围')
  const days = (Date.parse(dates[1]) - Date.parse(dates[0])) / 86400000 + 1
  if (days < 1 || days > max) throw new Error(`日期范围须为 1～${max} 个自然日`)
  return [dates[0], dates[1]]
}
export async function allPages<T>(fetchPage: (query: PageQuery) => Promise<Page<T>>): Promise<T[]> {
  const items: T[] = []
  for (let page_number = 1; ; page_number++) {
    const page = await fetchPage({ page_number, page_size: 500 })
    items.push(...page.items)
    if (items.length >= page.total) return items
    if (!page.items.length) throw new Error('关联列表分页数据不完整，请重试；未使用部分列表替换选择')
  }
}
export function usePagedList<T>(fetchPage: (query: PageQuery) => Promise<Page<T>>) {
  const rows = shallowRef<T[]>([])
  const total = ref(0), page = ref(1), size = ref(50), loading = ref(false), error = ref('')
  let sequence = 0
  onScopeDispose(() => { sequence++ })
  async function load(reset = false) {
    if (reset) page.value = 1
    const request = ++sequence
    loading.value = true; error.value = ''
    try {
      const data = await fetchPage({ page_number: page.value, page_size: size.value })
      if (request !== sequence) return
      rows.value = data.items; total.value = data.total
    } catch (e) { if (request === sequence) error.value = errorText(e) }
    finally { if (request === sequence) loading.value = false }
  }
  return { rows, total, page, size, loading, error, load }
}
export async function validateImage(file: File): Promise<void> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('仅支持 JPEG、PNG、WebP 图片')
  if (file.size > 10 * 1024 * 1024) throw new Error('图片不能超过 10 MiB')
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    try { await image.decode() } catch { throw new Error('图片无法解码，请重新选择有效的 JPEG、PNG 或 WebP 文件') }
    if (image.naturalWidth * image.naturalHeight > 40000000) throw new Error('图片不能超过 4000 万像素，请缩小后重试')
  } finally { URL.revokeObjectURL(url) }
}
