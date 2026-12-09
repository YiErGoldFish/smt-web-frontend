<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { checkApi } from '@/api/Check'
import { allPages, errorText } from './useCheck'
const props = defineProps<{ modelValue?: string | string[]; kind: 'devices' | 'templates' | 'plans' | 'versions'; templateId?: string; multiple?: boolean; placeholder: string; disabled?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: string | string[]]; change: [] }>()
const options = ref<{ value: string; label: string }[]>([]), loading = ref(false), error = ref('')
let sequence = 0
const selected = computed(() => Array.isArray(props.modelValue) ? props.modelValue : props.modelValue ? [props.modelValue] : [])
const missing = computed(() => selected.value.filter(id => !options.value.some(option => option.value === id)))
async function load() {
  const seq = ++sequence; loading.value = true; error.value = ''
  try {
    let items: { value: string; label: string }[]
    if (props.kind === 'devices') items = (await allPages(q => checkApi.devices(q))).map(d => ({ value: d.id, label: `${d.code} · ${d.name}${d.status === 'inactive' ? '（停用）' : ''}` }))
    else if (props.kind === 'plans') items = (await allPages(q => checkApi.plans(q))).map(p => ({ value: p.id, label: `${p.name}${p.status === 'paused' ? '（暂停）' : ''}` }))
    else if (props.kind === 'templates') items = (await allPages(q => checkApi.templates({ ...q, archived: false }))).filter(t => t.latest_version_id).map(t => ({ value: t.id, label: t.name }))
    else items = props.templateId ? (await allPages(q => checkApi.versions(props.templateId!, q))).map(v => ({ value: v.id, label: `V${v.version_number} · ${v.name}` })) : []
    if (seq === sequence) options.value = items
  } catch (e) { if (seq === sequence) error.value = errorText(e) }
  finally { if (seq === sequence) loading.value = false }
}
watch(() => [props.kind, props.templateId], () => { options.value = []; void load() }, { immediate: true })
function update(value: string | string[] | undefined | null) { emit('update:modelValue', value ?? (props.multiple ? [] : '')); emit('change') }
</script>
<template>
  <div class="resource-select">
    <el-select :model-value="modelValue" :multiple="multiple" :multiple-limit="multiple ? 1000 : 0" filterable clearable collapse-tags collapse-tags-tooltip :loading="loading" :disabled="disabled" :placeholder="placeholder" :aria-label="placeholder" @update:model-value="update" @visible-change="(visible: boolean) => { if (visible && !loading) load() }">
      <el-option v-for="id in missing" :key="id" :value="id" :label="`已关联：${id}`" />
      <el-option v-for="option in options" :key="option.value" :value="option.value" :label="option.label" />
    </el-select>
    <div v-if="error" class="select-error">{{ error }} <el-button link type="primary" @click="load">重试加载</el-button></div>
    <small v-if="loading">正在读取完整关联列表…</small>
  </div>
</template>
<style scoped>
.resource-select { min-width: 180px; width: 100%; }
.select-error { color: var(--error-color); font-size: var(--font-size-xs); }
small { color: var(--text-secondary); }
</style>
