import type { ChatAttachmentMeta } from '@/types/chat'

/**
 * 附件类型对应的 Font Awesome 文件图标。
 *
 * image 气泡里渲染的是缩略图，这里的图标只在兜底时用；其余 kind 一图一义，
 * 未识别的类型统一落回通用文档图标。
 */
export function attachmentIcon(kind: ChatAttachmentMeta['kind']): string {
  switch (kind) {
    case 'excel':
      return 'fa-file-excel'
    case 'word':
      return 'fa-file-word'
    case 'ppt':
      return 'fa-file-powerpoint'
    case 'pdf':
      return 'fa-file-pdf'
    case 'image':
      return 'fa-file-image'
    default:
      return 'fa-file-lines'
  }
}
