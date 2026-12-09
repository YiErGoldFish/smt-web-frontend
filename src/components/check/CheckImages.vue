<script setup lang="ts">
import { onBeforeUnmount, reactive, ref, watch } from 'vue'
import { checkApi, type ImageMetadata } from '@/api/Check'
import { confirmAction, errorText, validateImage } from './useCheck'
const props = defineProps<{ images: ImageMetadata[]; editable?: boolean; purpose?: 'standard' | 'evidence'; scopeId?: string; disabled?: boolean }>()
const emit = defineEmits<{ 'update:images': [images: ImageMetadata[]]; busy: [value: boolean] }>()
const urls = reactive<Record<string, string>>({}), failures = reactive<Record<string, string>>({})
const error = ref(''), busy = ref(false), input = ref<HTMLInputElement>()
const pending = new Set<string>()
let alive = true
async function load(image: ImageMetadata) {
  if (pending.has(image.id)) return
  pending.add(image.id); delete failures[image.id]
  try {
    const blob = await checkApi.imageContent(image.id)
    if (!alive || !props.images.some(item => item.id === image.id)) return
    if (urls[image.id]) URL.revokeObjectURL(urls[image.id]!)
    urls[image.id] = URL.createObjectURL(blob)
  } catch (e) { if (alive) failures[image.id] = errorText(e) }
  finally { pending.delete(image.id) }
}
watch(() => props.images.map(image => image.id), () => {
  for (const id of Object.keys(urls)) if (!props.images.some(image => image.id === id)) { URL.revokeObjectURL(urls[id]!); delete urls[id]; delete failures[id] }
  for (const image of props.images) if (!urls[image.id]) void load(image)
}, { immediate: true })
onBeforeUnmount(() => { alive = false; Object.values(urls).forEach(URL.revokeObjectURL) })
async function upload(event: Event) {
  const element = event.target as HTMLInputElement
  const files = Array.from(element.files || []); element.value = ''
  if (!files.length || !props.scopeId || !props.purpose) return
  error.value = ''
  if (props.images.length + files.length > 10) { error.value = '每步最多 10 张图片'; return }
  busy.value = true; emit('busy', true)
  const collected = [...props.images]
  try {
    for (const file of files) {
      try {
        await validateImage(file)
        const scope = props.purpose === 'standard' ? { purpose: 'standard' as const, template_id: props.scopeId } : { purpose: 'evidence' as const, task_id: props.scopeId }
        const image = await checkApi.uploadImage(file, scope)
        collected.push(image)
        emit('update:images', [...collected])
      } catch (e) { error.value += `${file.name}：${errorText(e)}。可重新选择该文件重试。\n` }
    }
  } finally { busy.value = false; emit('busy', false) }
}
async function remove(image: ImageMetadata) {
  if (!await confirmAction(props.purpose === 'standard' ? '从当前步骤移除此标准图引用？保存草稿后生效，不影响已发布版本。' : '移除此步骤的现场图片？尚未提交的图片将在保留期后清理。')) return
  emit('update:images', props.images.filter(item => item.id !== image.id))
}
</script>

<template>
  <div class="check-images">
    <div class="image-grid">
      <div v-for="image in images" :key="image.id" class="image-tile">
        <el-image v-if="urls[image.id]" :src="urls[image.id]" :preview-src-list="[urls[image.id]!]" preview-teleported fit="contain" :alt="image.filename" />
        <div v-else class="image-placeholder"><span>{{ failures[image.id] ? '图片加载失败' : '加载图片…' }}</span><el-button v-if="failures[image.id]" link type="primary" :title="failures[image.id]" @click="load(image)">重试</el-button><small v-if="failures[image.id]">{{ failures[image.id] }}</small></div>
        <span class="image-name" :title="image.filename">{{ image.filename }}</span>
        <el-button v-if="editable" link type="danger" :disabled="disabled || busy" @click="remove(image)">移除引用</el-button>
      </div>
    </div>
    <span v-if="!images.length" class="muted">暂无图片</span>
    <template v-if="editable">
      <input ref="input" class="file-input" type="file" accept="image/jpeg,image/png,image/webp" multiple aria-label="选择点检图片" @change="upload" />
      <el-button type="primary" plain :disabled="disabled || images.length >= 10" :loading="busy" @click="input?.click()">{{ busy ? '正在上传' : '上传图片' }}</el-button>
      <small class="muted">JPEG / PNG / WebP，每张 ≤10 MiB、≤4000 万像素，最多 10 张。未引用图片保留 7 天。</small>
    </template>
    <el-alert v-if="error" :title="error" type="error" :closable="false" show-icon />
  </div>
</template>

<style scoped>
.check-images { display: grid; gap: var(--spacing-2); }
.image-grid { display: flex; flex-wrap: wrap; gap: var(--spacing-3); }
.image-tile { width: 144px; border: 1px solid var(--divider-gray); border-radius: var(--radius-md); padding: var(--spacing-2); display: grid; gap: var(--spacing-1); }
.el-image, .image-placeholder { width: 126px; height: 104px; background: var(--background-gray); border-radius: var(--radius-sm); }
.image-placeholder { display: flex; flex-direction: column; justify-content: center; font-size: var(--font-size-xs); overflow: auto; }
.image-name { white-space: nowrap; text-overflow: ellipsis; overflow: hidden; font-size: var(--font-size-xs); }
.file-input { display: none; }
.muted { color: var(--text-secondary); font-size: var(--font-size-xs); }
.check-images > .el-button { justify-self: start; }
</style>
