/**
 * 复制文本到剪贴板
 *
 * 内网 http 部署属于非 secure context，navigator.clipboard 不可用，
 * 回退到 execCommand 方案。
 */
export async function copyToClipboard(text: string): Promise<void> {
    if (navigator.clipboard?.writeText) {
        try {
            await navigator.clipboard.writeText(text)
            return
        } catch {
            // 权限被拒或页面失去焦点时 writeText 会 reject，降级到 execCommand
        }
    }
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    if (!copied) throw new Error('复制失败，请手动选择文本复制')
}
