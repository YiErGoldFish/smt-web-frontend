import type { ChatAttachmentMeta } from '@/types/chat'

/**
 * 统一文件预览的类型与工具（供 FilePreviewDialog / FilePreviewPage / 各调用方共用）
 */

export type PreviewKind =
  | 'image'
  | 'text'
  | 'markdown'
  | 'pdf'
  | 'word'
  | 'excel'
  | 'ppt'
  | 'unsupported'

/** open() 的统一请求参数：调用方包装各自的鉴权与下载差异，渲染逻辑全部收敛到核心组件 */
export interface FilePreviewRequest {
  /** 显示用文件名（含扩展名），也是 kind 之外的类型推断来源 */
  filename: string
  kind: PreviewKind
  /** 取流函数。signal 在对话框关闭/重开/重试时被中止，axios/fetch 均可透传 */
  loader?: (signal: AbortSignal) => Promise<Blob>
  /** 下载动作：对话框 footer、错误态/不支持态的下载按钮都调它；不传则隐藏下载按钮 */
  download?: () => void
}

const EXT_KIND: Record<string, PreviewKind> = {
  png: 'image',
  jpg: 'image',
  jpeg: 'image',
  gif: 'image',
  bmp: 'image',
  webp: 'image',
  svg: 'image',
  ico: 'image',
  txt: 'text',
  log: 'text',
  json: 'text',
  csv: 'text',
  md: 'markdown',
  markdown: 'markdown',
  pdf: 'pdf',
  doc: 'word',
  docx: 'word',
  xls: 'excel',
  xlsx: 'excel',
  ppt: 'ppt',
  pptx: 'ppt',
}

/** 取路径末段的小写扩展名；无扩展名（含 .gitignore 这类隐藏文件）返回 '' */
function extensionOf(filename: string): string {
  // 定宽列（如 NETPATH nvarchar）的尾随空格会让 "jpg   " 查不到类型，点击直接变成下载
  const name = (filename.split(/[\\/]/).pop() ?? '').trim()
  const dot = name.lastIndexOf('.')
  return dot <= 0 ? '' : name.slice(dot + 1).toLowerCase()
}

/** 从文件名（或完整路径，兼容 / 与 \）推断预览类型 */
export function detectPreviewKind(filename: string): PreviewKind {
  return EXT_KIND[extensionOf(filename)] ?? 'unsupported'
}

const CHAT_KIND_MAP: Record<ChatAttachmentMeta['kind'], PreviewKind> = {
  image: 'image',
  text: 'text',
  excel: 'excel',
  pdf: 'pdf',
  word: 'word',
  ppt: 'ppt',
  file: 'unsupported',
}

/** AI 附件的 kind → 统一预览类型 */
export function chatKindToPreviewKind(kind: ChatAttachmentMeta['kind']): PreviewKind {
  return CHAT_KIND_MAP[kind]
}

const EXT_ICON: Record<string, string> = {
  xlsx: 'fas fa-file-excel',
  xls: 'fas fa-file-excel',
  md: 'fab fa-markdown',
  markdown: 'fab fa-markdown',
  pdf: 'fas fa-file-pdf',
  ppt: 'fas fa-file-powerpoint',
  pptx: 'fas fa-file-powerpoint',
  doc: 'fas fa-file-word',
  docx: 'fas fa-file-word',
  txt: 'fas fa-file-alt',
  log: 'fas fa-file-alt',
  zip: 'fas fa-file-archive',
  '7z': 'fas fa-file-archive',
  rar: 'fas fa-file-archive',
}

const KIND_ICON: Record<PreviewKind, string> = {
  image: 'fas fa-file-image',
  text: 'fas fa-file-alt',
  markdown: 'fab fa-markdown',
  pdf: 'fas fa-file-pdf',
  word: 'fas fa-file-word',
  excel: 'fas fa-file-excel',
  ppt: 'fas fa-file-powerpoint',
  unsupported: 'fas fa-file',
}

/** Font Awesome 图标类：扩展名优先（保留 zip/7z 等不可预览类型的图标），再按 kind 兜底 */
export function previewFileIcon(filename: string): string {
  const ext = extensionOf(filename)
  return EXT_ICON[ext] ?? KIND_ICON[detectPreviewKind(filename)]
}

const EXT_LABEL: Record<string, string> = {
  xlsx: 'Excel 表格',
  xls: 'Excel 表格 (旧版)',
  md: 'Markdown 文档',
  markdown: 'Markdown 文档',
  pdf: 'PDF 文档',
  ppt: 'PowerPoint 演示文稿',
  pptx: 'PowerPoint 演示文稿',
  doc: 'Word 文档',
  docx: 'Word 文档',
  txt: '文本文件',
  log: '日志文件',
  json: 'JSON 文件',
  csv: 'CSV 文件',
  zip: 'ZIP 压缩包',
  '7z': '7Z 压缩包',
  rar: 'RAR 压缩包',
}

const KIND_LABEL: Record<PreviewKind, string> = {
  image: '图片',
  text: '文本文件',
  markdown: 'Markdown 文档',
  pdf: 'PDF 文档',
  word: 'Word 文档',
  excel: 'Excel 表格',
  ppt: 'PowerPoint 演示文稿',
  unsupported: '未知文件类型',
}

/** 文件类型中文名（扩展名优先，保留 xls「旧版」等细粒度描述） */
export function previewTypeLabel(filename: string): string {
  const ext = extensionOf(filename)
  return EXT_LABEL[ext] ?? KIND_LABEL[detectPreviewKind(filename)]
}

/* ---------------- 弹窗 → 独立页交接 ----------------
 * 请求对象里的 loader 是闭包（依赖各来源的鉴权 URL/ID），无法序列化进路由 query，
 * 故用模块级变量暂存；页面刷新后丢失，由独立页回退到 query 深链兜底。 */

let pendingPageRequest: FilePreviewRequest | null = null

export function setPendingPageRequest(req: FilePreviewRequest): void {
  pendingPageRequest = req
}

/** 取走即清空，避免下次进独立页误用旧请求 */
export function takePendingPageRequest(): FilePreviewRequest | null {
  const req = pendingPageRequest
  pendingPageRequest = null
  return req
}
