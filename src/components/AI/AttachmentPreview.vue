<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import FilePreviewDialog from '@/components/common/FilePreviewDialog.vue'
import { chatKindToPreviewKind } from '@/utils/filePreview'
import { fetchAttachmentBlob } from '@/api/AIChat'
import type { ChatAttachmentMeta } from '@/types/chat'

/**
 * 聊天附件预览入口（办公/编程两个 Agent 视图共用）。
 * 对外保持 open(meta) 命令式 API 不变；加载/渲染/错误/下载统一收敛到
 * FilePreviewDialog → FilePreviewContent，这里只做 meta → FilePreviewRequest 映射。
 */
const dialogRef = ref<InstanceType<typeof FilePreviewDialog> | null>(null)

/** 下载走带 Authorization 头的 fetch，再落盘，避免 token 出现在 URL 中 */
async function download(meta: ChatAttachmentMeta) {
  try {
    const blob = await fetchAttachmentBlob(meta.id)
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = meta.filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    // 大文件写入磁盘需要时间，延迟回收
    setTimeout(() => URL.revokeObjectURL(url), Math.max(10_000, Math.round(blob.size / 1024)))
  } catch (error) {
    ElMessage.error(error instanceof Error && error.message ? error.message : '下载失败')
  }
}

function open(meta: ChatAttachmentMeta) {
  dialogRef.value?.open({
    filename: meta.filename,
    kind: chatKindToPreviewKind(meta.kind),
    loader: (signal) => fetchAttachmentBlob(meta.id, signal),
    download: () => download(meta),
  })
}

defineExpose({ open })
</script>

<template>
  <FilePreviewDialog ref="dialogRef" />
</template>
