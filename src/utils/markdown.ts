import DOMPurify from 'dompurify'

/**
 * 净化 Markdown 渲染结果后再交给 v-html。
 *
 * marked 默认透传 HTML，知识库 .md 与 AI 回复都可能包含原生 HTML，
 * 不过一道净化就等于把上传内容当脚本执行。这里保留常规排版标签，
 * 剥离 script/iframe/style 与 on* 事件属性、javascript: 链接。
 */
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    FORBID_TAGS: ['style', 'form', 'input', 'button', 'iframe', 'object', 'embed'],
  })
}
