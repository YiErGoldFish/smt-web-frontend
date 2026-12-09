<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue'
import { fetchAttachmentBlob } from '@/api/AIChat'

/**
 * 授权图片：以 Authorization 头拉取附件并转成 objectURL 渲染，
 * 避免把 token 拼进 <img src> 的查询串。
 */
const props = defineProps<{ attachmentId: string }>()

const objectUrl = ref('')
let controller: AbortController | null = null

function reset() {
  controller?.abort()
  controller = null
  if (objectUrl.value) {
    URL.revokeObjectURL(objectUrl.value)
    objectUrl.value = ''
  }
}

async function load(id: string) {
  reset()
  if (!id) return
  const ac = new AbortController()
  controller = ac
  try {
    const blob = await fetchAttachmentBlob(id, ac.signal)
    if (ac.signal.aborted) return
    objectUrl.value = URL.createObjectURL(blob)
  } catch {
    // 网络失败或 401 时保持空白，不打断页面
  }
}

watch(() => props.attachmentId, load, { immediate: true })
onUnmounted(reset)
</script>

<template>
  <img v-if="objectUrl" :src="objectUrl" />
</template>
