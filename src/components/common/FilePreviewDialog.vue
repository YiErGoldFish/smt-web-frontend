<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import FilePreviewContent from './FilePreviewContent.vue'
import { setPendingPageRequest } from '@/utils/filePreview'
import type { FilePreviewRequest } from '@/utils/filePreview'

/**
 * 统一文件预览对话框。不用 v-model：调用方拿组件引用后 open(request)，
 * 加载/渲染/错误/下载全部由核心组件与 request.download 承担。
 *
 * 弹窗看不够时，footer 的「在独立页打开」把当前 request 暂存后跳转
 * /file-preview 全屏页，两处共用同一个渲染核心。
 */
const router = useRouter()

const visible = ref(false)
const request = ref<FilePreviewRequest | null>(null)

function open(req: FilePreviewRequest) {
  request.value = req
  visible.value = true
}

/** 弹窗 → 独立页：暂存请求后跳转，独立页 onMounted 优先消费 pending 请求 */
function openStandalone() {
  const current = request.value
  if (!current) return
  setPendingPageRequest(current)
  // 先关弹窗：@closed 置空 request 卸载核心组件，独立页会重新加载同一文件
  visible.value = false
  router.push({ name: 'file-preview' })
}

defineExpose({ open })
</script>

<template>
  <el-dialog
    v-model="visible"
    :title="request ? `预览：${request.filename}` : '预览'"
    width="min(1000px, 92vw)"
    :close-on-click-modal="false"
    @closed="request = null"
  >
    <div class="fpd__body">
      <FilePreviewContent v-if="request" :request="request" />
    </div>

    <template #footer>
      <el-button v-if="request" round @click="openStandalone">
        <i class="fas fa-expand"></i>&nbsp;在独立页打开
      </el-button>
      <el-button v-if="request?.download" type="primary" round @click="request.download()">
        <i class="fas fa-download"></i>&nbsp;下载文件
      </el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.fpd__body {
  height: 70vh;
  border: 1px solid var(--border-color, #e4e7ee);
  border-radius: var(--radius-md, 8px);
  overflow: hidden;
}
</style>
