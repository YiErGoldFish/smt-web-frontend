<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import '@vue-office/docx/lib/index.css'
import '@vue-office/excel/lib/index.css'
import { marked } from 'marked'
import { sanitizeHtml } from '@/utils/markdown'
import type { FilePreviewRequest } from '@/utils/filePreview'

// 按格式懒加载渲染器：预览 PDF 时不下载 docx/excel/pptx
const VueOfficeDocx = defineAsyncComponent(() => import('@vue-office/docx'))
const VueOfficeExcel = defineAsyncComponent(() => import('@vue-office/excel'))
const VueOfficePdf = defineAsyncComponent(() => import('@vue-office/pdf'))
const VueOfficePptx = defineAsyncComponent(() => import('@vue-office/pptx'))

/**
 * 统一预览核心：loader 拉流 → Blob → 按 kind 渲染。
 * loading/error/重试/不支持态/竞态中止/objectURL 释放都在这里，弹窗与独立页共用。
 */
const props = defineProps<{ request: FilePreviewRequest }>()

const loading = ref(true)
const error = ref('')
const buffer = shallowRef<ArrayBuffer | string>('')
const textContent = ref('')
const markdownHtml = ref('')
const imageUrl = ref('')

let controller: AbortController | null = null

const kind = computed(() => props.request.kind)
const isOffice = computed(() => ['pdf', 'word', 'excel', 'ppt'].includes(kind.value))
const excelOptions = computed(() => ({ xls: /\.xls$/i.test(props.request.filename) }))

function cleanup() {
  controller?.abort()
  controller = null
  if (imageUrl.value) URL.revokeObjectURL(imageUrl.value)
  imageUrl.value = ''
  buffer.value = ''
  textContent.value = ''
  markdownHtml.value = ''
  error.value = ''
}

async function load() {
  cleanup()
  const { request } = props
  if (request.kind === 'unsupported' || !request.loader) {
    loading.value = false
    return
  }
  const my = (controller = new AbortController())
  loading.value = true
  try {
    const blob = await request.loader(my.signal)
    // 每个 await 后校验：期间对话框已关闭或已换文件时静默退出
    if (my.signal.aborted || controller !== my) return
    switch (request.kind) {
      case 'image':
        imageUrl.value = URL.createObjectURL(blob)
        loading.value = false
        break
      case 'text':
        textContent.value = await blob.text()
        loading.value = false
        break
      case 'markdown':
        markdownHtml.value = sanitizeHtml(await marked(await blob.text()))
        loading.value = false
        break
      default:
        // office 类：数据一到就挂载组件，loading 浮层盖在上面，等 @rendered/@error 再撤
        // （不能等 loading=false 才挂载，否则 @rendered 永远不会来）
        buffer.value = await blob.arrayBuffer()
    }
  } catch (err) {
    if (my.signal.aborted || controller !== my) return
    error.value = err instanceof Error ? err.message : '加载失败，请重试'
    loading.value = false
  }
}

function onRendered() {
  loading.value = false
}

function onRenderError(err: Error) {
  console.error('文件渲染失败:', err)
  error.value = '文件渲染失败，可能是文件格式不正确或已损坏'
  loading.value = false
}

onMounted(load)
watch(() => props.request, load)
onUnmounted(cleanup)
</script>

<template>
  <div class="fpc">
    <img v-if="kind === 'image' && imageUrl" class="fpc__image" :src="imageUrl" :alt="request.filename" />

    <pre v-else-if="kind === 'text'" class="fpc__text">{{ textContent }}</pre>

    <!-- v-html 直出：知识库/AI 内容均为内部用户上传，与历史实现一致；如需加固在此统一加 DOMPurify -->
    <div v-else-if="kind === 'markdown'" class="fpc__markdown" v-html="markdownHtml"></div>

    <template v-else-if="isOffice && buffer">
      <VueOfficePdf v-if="kind === 'pdf'" class="fpc__office" :src="buffer" @rendered="onRendered"
        @error="onRenderError" />
      <VueOfficeDocx v-else-if="kind === 'word'" class="fpc__office" :src="buffer" @rendered="onRendered"
        @error="onRenderError" />
      <VueOfficeExcel v-else-if="kind === 'excel'" class="fpc__office" :src="buffer" :options="excelOptions"
        @rendered="onRendered" @error="onRenderError" />
      <VueOfficePptx v-else-if="kind === 'ppt'" class="fpc__office" :src="buffer" @rendered="onRendered"
        @error="onRenderError" />
    </template>

    <!-- 不支持预览的格式 -->
    <div v-else-if="kind === 'unsupported'" class="fpc__state">
      <i class="fas fa-file"></i>
      <span class="fpc__state-title">该文件格式不支持在线预览</span>
      <span>请下载后使用对应软件打开</span>
      <el-button v-if="request.download" type="primary" round style="margin-top: 16px" @click="request.download()">
        <i class="fas fa-download"></i>&nbsp;下载文件
      </el-button>
    </div>

    <!-- 加载/错误浮层：盖在已挂载的 office 组件上，渲染完成或失败后撤掉 -->
    <div v-if="loading" class="fpc__state fpc__state--overlay">
      <el-icon class="is-loading" :size="30">
        <Loading />
      </el-icon>
      <span>正在加载预览…</span>
    </div>
    <div v-else-if="error" class="fpc__state fpc__state--overlay fpc__state--error">
      <i class="fas fa-exclamation-triangle"></i>
      <span class="fpc__state-title">预览加载失败</span>
      <span>{{ error }}</span>
      <div class="fpc__state-actions">
        <el-button type="primary" round @click="load">
          <i class="fas fa-redo"></i>&nbsp;重试
        </el-button>
        <el-button v-if="request.download" round @click="request.download()">
          <i class="fas fa-download"></i>&nbsp;下载文件
        </el-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fpc {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: auto;
  background: var(--white, #fff);
}

/* 图片 */
.fpc__image {
  display: block;
  max-width: 100%;
  margin: 0 auto;
}

/* 纯文本 */
.fpc__text {
  margin: 0;
  padding: var(--spacing-5, 20px);
  white-space: pre-wrap;
  word-break: break-word;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: var(--font-size-sm, 13px);
  line-height: 1.6;
  color: var(--text-primary, #1b1b1c);
}

/* Markdown */
.fpc__markdown {
  max-width: 900px;
  margin: 0 auto;
  padding: var(--spacing-8, 32px);
  line-height: 1.8;
  color: var(--text-primary);
}

.fpc__markdown :deep(h1) {
  font-size: 2.2em;
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-5, 20px);
  padding-bottom: var(--spacing-3, 12px);
  border-bottom: 2px solid var(--divider-gray);
}

.fpc__markdown :deep(h2) {
  font-size: 1.6em;
  font-weight: var(--font-weight-bold);
  margin-top: var(--spacing-7, 28px);
  margin-bottom: var(--spacing-4, 16px);
  padding-bottom: var(--spacing-2, 8px);
  border-bottom: 1px solid var(--divider-gray);
}

.fpc__markdown :deep(h3) {
  font-size: 1.3em;
  font-weight: var(--font-weight-bold);
  margin-top: var(--spacing-6, 24px);
  margin-bottom: var(--spacing-3, 12px);
}

.fpc__markdown :deep(h4),
.fpc__markdown :deep(h5),
.fpc__markdown :deep(h6) {
  font-size: 1.15em;
  font-weight: var(--font-weight-bold);
  margin-top: var(--spacing-5, 20px);
  margin-bottom: var(--spacing-3, 12px);
}

.fpc__markdown :deep(p) {
  margin-bottom: var(--spacing-4, 16px);
}

.fpc__markdown :deep(ul),
.fpc__markdown :deep(ol) {
  margin-bottom: var(--spacing-4, 16px);
  padding-left: var(--spacing-7, 28px);
}

.fpc__markdown :deep(li) {
  margin-bottom: var(--spacing-2, 8px);
}

.fpc__markdown :deep(code) {
  background: var(--background-gray);
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 0.9em;
}

.fpc__markdown :deep(pre) {
  background: var(--background-gray);
  padding: var(--spacing-5, 20px);
  border-radius: var(--radius-md);
  overflow-x: auto;
  margin-bottom: var(--spacing-5, 20px);
}

.fpc__markdown :deep(pre code) {
  background: transparent;
  padding: 0;
}

.fpc__markdown :deep(blockquote) {
  border-left: 4px solid var(--primary-color);
  padding-left: var(--spacing-5, 20px);
  margin: var(--spacing-5, 20px) 0;
  color: var(--text-secondary);
}

.fpc__markdown :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: var(--spacing-5, 20px);
}

.fpc__markdown :deep(th),
.fpc__markdown :deep(td) {
  border: 1px solid var(--border-color);
  padding: var(--spacing-3, 12px) var(--spacing-4, 16px);
  text-align: left;
}

.fpc__markdown :deep(th) {
  background: var(--background-gray);
  font-weight: var(--font-weight-bold);
}

.fpc__markdown :deep(a) {
  color: var(--primary-color);
  text-decoration: none;
}

.fpc__markdown :deep(a:hover) {
  text-decoration: underline;
}

.fpc__markdown :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: var(--radius-md);
}

.fpc__markdown :deep(hr) {
  border: none;
  border-top: 1px solid var(--divider-gray);
  margin: var(--spacing-6, 24px) 0;
}

/* Office 渲染容器 */
.fpc__office {
  width: 100%;
  height: 100%;
}

.fpc__office :deep(.vue-office-docx),
.fpc__office :deep(.vue-office-excel),
.fpc__office :deep(.vue-office-pdf),
.fpc__office :deep(.vue-office-pptx) {
  width: 100%;
  height: 100%;
}

/* 加载/错误/不支持状态 */
.fpc__state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 100%;
  color: var(--text-secondary, #5f646c);
  font-size: var(--font-size-sm, 13px);
}

.fpc__state > i {
  font-size: 28px;
}

.fpc__state-title {
  font-size: var(--font-size-base, 14px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-primary);
}

.fpc__state-actions {
  display: flex;
  gap: var(--spacing-3, 12px);
  margin-top: var(--spacing-2, 8px);
}

/* 盖在已挂载的 office 组件上，避免「等 rendered 才撤 loading」的死锁 */
.fpc__state--overlay {
  position: absolute;
  inset: 0;
  z-index: 5;
  background: var(--white, #fff);
}

.fpc__state--error > i {
  color: #f59e0b;
}
</style>
