<style lang="css" scoped>
/* 流式下载进度弹窗 */
.stream-download-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.stream-download-dialog {
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e6eb;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  width: min(520px, 92vw);
  overflow: hidden;
  animation: slideUp 0.25s ease-out;
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* 头部 */
.dialog-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e6eb;
  background: linear-gradient(180deg, rgba(30, 136, 229, 0.08) 0%, #fff 100%);
}

.header-icon {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: rgba(30, 136, 229, 0.1);
  color: #1e88e5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.header-text {
  min-width: 0;
  flex: 1;
}

.header-title {
  font-size: 16px;
  font-weight: 600;
  color: #1d2129;
  margin: 0;
}

.header-subtitle {
  font-size: 12px;
  color: #86909c;
  margin: 4px 0 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 主体内容 */
.dialog-body {
  padding: 24px;
}

/* 进度条区域 */
.progress-section {
  margin-bottom: 20px;
}

.progress-bar-container {
  position: relative;
  height: 12px;
  background: #f2f3f5;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 12px;
}

.progress-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #1e88e5, #42a5f5);
  border-radius: 6px;
  transition: width 0.3s ease;
  position: relative;
}

.progress-bar-fill.completed {
  background: linear-gradient(90deg, #52c41a, #73d137);
}

.progress-bar-fill.error {
  background: linear-gradient(90deg, #f44336, #ef5350);
}

.progress-percent {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

/* 详细信息 */
.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 16px;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-label {
  font-size: 12px;
  color: #86909c;
}

.detail-value {
  font-size: 14px;
  font-weight: 500;
  color: #1d2129;
}

.detail-value.highlight {
  color: #1e88e5;
}

.detail-value.success {
  color: #52c41a;
}

/* 状态提示 */
.status-tip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: rgba(30, 136, 229, 0.05);
  border-radius: 8px;
  margin-top: 16px;
  font-size: 13px;
  color: #1e88e5;
}

.status-tip i {
  font-size: 16px;
}

.status-tip.success {
  background: rgba(82, 196, 26, 0.08);
  color: #52c41a;
}

.status-tip.error {
  background: rgba(244, 67, 54, 0.08);
  color: #f44336;
}

/* 底部按钮 */
.dialog-footer {
  padding: 16px 24px 20px;
  border-top: 1px solid #e5e6eb;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  border-radius: 20px;
  border: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #1e88e5, #42a5f5);
  color: #fff;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(30, 136, 229, 0.35);
}

.btn-default {
  background: #f2f3f5;
  color: #1d2129;
}

.btn-default:hover {
  background: #e5e6eb;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}
</style>

<template>
  <div v-if="visible" class="stream-download-overlay" @click.self="handleCancel">
    <div class="stream-download-dialog">
      <!-- 头部 -->
      <div class="dialog-header">
        <div class="header-icon">
          <i :class="statusIcon"></i>
        </div>
        <div class="header-text">
          <h3 class="header-title">{{ dialogTitle }}</h3>
          <p class="header-subtitle" :title="filename">{{ filename }}</p>
        </div>
      </div>

      <!-- 主体 -->
      <div class="dialog-body">
        <!-- 进度条 -->
        <div class="progress-section">
          <div class="progress-bar-container">
            <div 
              class="progress-bar-fill" 
              :class="{ completed: isCompleted, error: isError || isCancelled }"
              :style="{ width: `${progress.percent}%` }"
            >
              <span class="progress-percent">{{ progress.percent }}%</span>
            </div>
          </div>
        </div>

        <!-- 详细信息 -->
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">已下载</span>
            <span class="detail-value highlight">{{ formatBytes(progress.loaded) }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">总大小</span>
            <span class="detail-value">{{ progress.total > 0 ? formatBytes(progress.total) : '未知' }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">下载速度</span>
            <span class="detail-value">{{ formatSpeed(progress.speed) }}/s</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">剩余时间</span>
            <span class="detail-value">{{ formatTime(progress.remainingTime) }}</span>
          </div>
        </div>

        <!-- 状态提示 -->
        <div v-if="statusMessage" class="status-tip" :class="{ success: isCompleted, error: isError || isCancelled }">
          <i :class="statusIcon"></i>
          <span>{{ statusMessage }}</span>
        </div>
      </div>

      <!-- 底部按钮 -->
      <div class="dialog-footer">
        <button 
          v-if="!isCompleted && !isError && !isCancelled" 
          class="btn btn-default" 
          @click="handleCancel"
          :disabled="isCancelling"
        >
          <i class="fas fa-stop-circle"></i> 取消下载
        </button>
        <button 
          v-if="isCompleted || isError || isCancelled" 
          class="btn btn-primary" 
          @click="handleClose"
        >
          <i class="fas fa-check"></i> 关闭
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserInformationStore } from '@/stores/UserInformation'

const userStore = useUserInformationStore()

interface ProgressData {
  loaded: number
  total: number
  percent: number
  speed: number
  remainingTime: number
}

const props = defineProps<{
  fileId?: number
  filename?: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

// 状态管理
const visible = ref(false)
const isCancelling = ref(false)
const isCompleted = ref(false)
const isError = ref(false)
const isCancelled = ref(false)
const currentFileId = ref(0)
const currentFilename = ref('')
const progress = ref<ProgressData>({
  loaded: 0,
  total: 0,
  percent: 0,
  speed: 0,
  remainingTime: 0,
})

let cancelDownload: (() => void) | null = null

// 计算属性
const dialogTitle = computed(() => {
  if (isCompleted.value) return '下载完成'
  if (isError.value) return '下载失败'
  if (isCancelled.value) return '下载已取消'
  return '文件下载中'
})

const statusIcon = computed(() => {
  if (isCompleted.value) return 'fas fa-check-circle'
  if (isError.value) return 'fas fa-exclamation-circle'
  if (isCancelled.value) return 'fas fa-ban'
  return 'fas fa-download'
})

const statusMessage = computed(() => {
  if (isCompleted.value) return '文件已保存到浏览器下载目录'
  if (isError.value) return '下载过程中出现错误，请重试'
  if (isCancelled.value) return '已取消下载，可重新发起'
  if (progress.value.total === 0) return '正在获取文件大小...'
  return '下载进行中，请勿关闭页面'
})

const filename = computed(() => currentFilename.value || props.filename || '未知文件')

// 格式化函数
function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`
}

function formatSpeed(bytesPerSecond: number): string {
  return formatBytes(bytesPerSecond)
}

function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds === 0) return '--'
  if (seconds < 60) return `${Math.round(seconds)}秒`
  const minutes = Math.floor(seconds / 60)
  const secs = Math.round(seconds % 60)
  return `${minutes}分${secs}秒`
}

// 打开弹窗并开始下载
async function open(fileId?: number, filename?: string) {
  currentFileId.value = fileId || props.fileId || 0
  currentFilename.value = filename || props.filename || '未知文件'
  
  visible.value = true
  isCompleted.value = false
  isError.value = false
  isCancelled.value = false
  progress.value = {
    loaded: 0,
    total: 0,
    percent: 0,
    speed: 0,
    remainingTime: 0,
  }

  if (!currentFileId.value) {
    ElMessage.error('文件 ID 无效')
    visible.value = false
    return
  }

  try {
    // 导入修复后的流式下载工具（零内存占用）
    const { streamDownloadWithCancel } = await import('@/utils/streamDownload')
    const baseURL = import.meta.env.VITE_API_URL as string
    
    // 获取 Token
    const userStore = useUserInformationStore()
    const token = userStore.access_token
    
    const { download, cancel } = streamDownloadWithCancel(
      `${baseURL}/knowledge/files/${currentFileId.value}/stream`,
      {
        onProgress: (p) => {
          progress.value = p
        },
        token, // 传递 Token
      }
    )
    
    cancelDownload = cancel
    
    await download
    
    isCompleted.value = true
    ElMessage.success('下载完成')
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      isCancelled.value = true
      ElMessage.info('下载已取消')
    } else {
      console.error('下载失败:', error)
      isError.value = true
      ElMessage.error('下载失败，请重试')
    }
  }
}

// 取消下载
function handleCancel() {
  if (cancelDownload) {
    isCancelling.value = true
    cancelDownload()
    isCancelling.value = false
  }
}

// 关闭弹窗
function handleClose() {
  visible.value = false
  emit('close')
}

// 暴露方法给父组件
defineExpose({
  open,
})
</script>
