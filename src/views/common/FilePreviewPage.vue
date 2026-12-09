<style lang="css" scoped>
/* 预览页面容器 */
.preview-page {
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--background-gray);
}

/* 顶部工具栏 */
.preview-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--spacing-4) var(--spacing-6);
    background: var(--white);
    border-bottom: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
    flex-shrink: 0;
}

.toolbar-left {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
}

.toolbar-left .back-btn {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    padding: var(--spacing-2) var(--spacing-4);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--white);
    color: var(--text-primary);
    cursor: pointer;
    transition: all var(--transition-fast) var(--ease-in-out);
}

.toolbar-left .back-btn:hover {
    border-color: var(--primary-color);
    color: var(--primary-color);
    background: rgba(30, 136, 229, 0.05);
}

.file-info {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
}

.file-icon {
    width: 40px;
    height: 40px;
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-xl);
    background: rgba(30, 136, 229, 0.08);
    color: var(--primary-color);
}

.file-details h3 {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
    margin: 0;
}

.file-details span {
    font-size: var(--font-size-xs);
    color: var(--text-secondary);
}

.toolbar-right {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
}

.toolbar-right .el-button {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
}

/* 预览内容区域 */
.preview-content {
    flex: 1;
    overflow: auto;
    padding: var(--spacing-5);
    display: flex;
    justify-content: center;
    align-items: flex-start;
}

.preview-container {
    width: 100%;
    max-width: 1400px;
    height: calc(100vh - 120px);
    background: var(--white);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

/* 无有效预览来源（既无弹窗交接请求、深链参数也缺失/失效） */
.preview-invalid {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-3);
    color: var(--text-secondary);
    font-size: var(--font-size-base);
}

.preview-invalid i {
    font-size: 3rem;
}
</style>

<template>
    <div class="preview-page">
        <!-- 顶部工具栏 -->
        <div class="preview-toolbar">
            <div class="toolbar-left">
                <button class="back-btn" @click="goBack">
                    <i class="fas fa-arrow-left"></i>
                    <span>返回</span>
                </button>
                <div class="file-info">
                    <div class="file-icon">
                        <i :class="previewFileIcon(displayName)"></i>
                    </div>
                    <div class="file-details">
                        <h3>{{ displayName }}</h3>
                        <span>{{ previewTypeLabel(displayName) }}</span>
                    </div>
                </div>
            </div>
            <div class="toolbar-right">
                <el-button round :disabled="!fileRequest?.download" @click="downloadFile">
                    <i class="fas fa-download"></i>
                    <span>下载</span>
                </el-button>
            </div>
        </div>

        <!-- 预览内容区域：加载/渲染/错误态全部由核心组件承担 -->
        <div class="preview-content">
            <div class="preview-container">
                <FilePreviewContent v-if="fileRequest" style="flex: 1; min-height: 0" :request="fileRequest" />
                <div v-else class="preview-invalid">
                    <i class="fas fa-link-slash"></i>
                    <span>预览链接已失效，请返回重新打开</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import FilePreviewContent from '@/components/common/FilePreviewContent.vue'
import { downloadKnowledgeFile, downloadKnowledgeFileNative } from '@/api/Knowledge'
import { detectPreviewKind, previewFileIcon, previewTypeLabel, takePendingPageRequest } from '@/utils/filePreview'
import type { FilePreviewRequest } from '@/utils/filePreview'

/**
 * 独立预览页（/file-preview）。渲染核心与统一弹窗共用 FilePreviewContent：
 * - 预览弹窗点「在独立页打开」→ pending 交接请求，任何来源（知识库/AI/查询）都能全屏续看
 * - 直接带 ?fileId=&filename= 访问 → 知识库深链（书签/历史记录兼容）
 * 两者皆无 → 页面级「链接已失效」提示
 */
const route = useRoute()
const router = useRouter()

const fileId = computed(() => Number(route.query.fileId) || 0)
const filename = computed(() => (route.query.filename as string) || '未知文件')

const fileRequest = ref<FilePreviewRequest | null>(null)
const displayName = computed(() => fileRequest.value?.filename ?? filename.value)

onMounted(() => {
  const pending = takePendingPageRequest()
  if (pending) {
    fileRequest.value = pending
    return
  }
  if (fileId.value) {
    fileRequest.value = {
      filename: filename.value,
      kind: detectPreviewKind(filename.value),
      loader: (signal) => downloadKnowledgeFile(fileId.value, { signal }).then((r) => r.data),
      download: () => downloadKnowledgeFileNative(fileId.value),
    }
  }
})

function downloadFile() {
  const download = fileRequest.value?.download
  if (!download) {
    ElMessage.error('当前没有可下载的文件')
    return
  }
  download()
}

function goBack() {
  router.back()
}
</script>
