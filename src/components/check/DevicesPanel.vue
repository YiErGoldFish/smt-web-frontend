<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { checkApi, type Device, type DeviceStatus } from '@/api/Check'
import { confirmAction, errorText, formatTime, usePagedList } from './useCheck'
import PermissionButton from '@/components/base/PermissionButton.vue'
const props = defineProps<{ canManage: boolean }>()
const emit = defineEmits<{ changed: [] }>()
const filters = reactive({ keyword: '', section: '', line: '', status: '' as DeviceStatus | '' })
const { rows, total, page, size, loading, error, load } = usePagedList(q => checkApi.devices({ ...q, keyword: filters.keyword || undefined, section: filters.section || undefined, line: filters.line || undefined, status: filters.status || undefined }))
const visible = ref(false), busy = ref(false), formError = ref(''), target = ref<Device>(), detail = ref<Device>()
const form = reactive({ codes: '', name: '', section: '', line: '', location: '', status: 'active' as DeviceStatus, prefix: '', count: 1, start: 1 })
function create() {
  target.value = undefined; formError.value = ''; Object.assign(form, { codes: '', name: '', section: '', line: '', location: '', status: 'active', prefix: '', count: 1, start: 1 }); visible.value = true
}
async function open(row: Device, edit: boolean) {
  busy.value = true
  try {
    const device = await checkApi.device(row.id)
    if (!edit) { detail.value = device; return }
    target.value = device; Object.assign(form, { codes: device.code, name: device.name, section: device.section || '', line: device.line || '', location: device.location || '', status: device.status }); formError.value = ''; visible.value = true
  } catch (e) { error.value = errorText(e) } finally { busy.value = false }
}
function generate() {
  form.codes = Array.from({ length: form.count }, (_, index) => `${form.prefix}${String(form.start + index).padStart(3, '0')}`).join('\n')
}
async function save() {
  formError.value = ''
  if (!form.name.trim()) { formError.value = '设备名称必填'; return }
  const codes = form.codes.split(/\r?\n/).map(c => c.trim().toUpperCase()).filter(Boolean)
  if (!target.value && (!codes.length || codes.length > 200 || codes.some(c => !/^[A-Z0-9._-]{1,64}$/.test(c)) || new Set(codes).size !== codes.length)) { formError.value = '请填写 1～200 个不重复编号，每行一个；仅允许字母、数字、点、下划线、连字符，最多 64 字符'; return }
  if (!await confirmAction(target.value ? '保存此设备修改？启停仅影响未来任务，历史任务仍保留。' : `确认登记 ${codes.length} 台设备？编号保存后不可修改。`)) return
  busy.value = true
  try {
    const fields = { name: form.name.trim(), section: form.section.trim() || null, line: form.line.trim() || null, location: form.location.trim() || null, status: form.status }
    if (target.value) await checkApi.updateDevice(target.value.id, { ...fields, expected_revision: target.value.revision })
    else await checkApi.createDevices(codes.map(code => ({ ...fields, code })))
    visible.value = false; ElMessage.success('设备已保存'); await load(); emit('changed')
  } catch (e) { formError.value = errorText(e) }
  finally { busy.value = false }
}
onMounted(() => load())
</script>
<template>
  <section>
    <div class="toolbar">
      <el-input v-model="filters.keyword" class="search-box" placeholder="搜索设备编号 / 名称" clearable @keyup.enter="load(true)" />
      <el-input v-model="filters.section" placeholder="课别" clearable /><el-input v-model="filters.line" placeholder="线体" clearable />
      <el-select v-model="filters.status" placeholder="全部状态" clearable><el-option label="启用" value="active" /><el-option label="停用" value="inactive" /></el-select>
      <el-button type="primary" plain :loading="loading" @click="load(true)">查询</el-button><PermissionButton type="primary" round :allowed="canManage" module="check" :level="3" @click="create">登记设备</PermissionButton>
    </div>
    <el-alert v-if="error" :title="error" type="error" show-icon :closable="false" />
    <el-table v-else v-loading="loading || busy" :data="rows" empty-text="当前筛选下暂无设备" class="check-table">
      <el-table-column prop="code" label="设备编号" min-width="140" /><el-table-column prop="name" label="设备名称" min-width="160" />
      <el-table-column prop="section" label="课别" min-width="90" /><el-table-column prop="line" label="线体" min-width="90" /><el-table-column prop="location" label="位置" min-width="120" />
      <el-table-column label="状态" width="90"><template #default="{ row }"><el-tag :type="row.status === 'active' ? 'success' : 'info'" round>{{ row.status === 'active' ? '启用' : '停用' }}</el-tag></template></el-table-column>
      <el-table-column label="操作" width="150" fixed="right"><template #default="{ row }"><el-button link type="primary" @click="open(row, false)">详情</el-button><PermissionButton link type="primary" :allowed="canManage" module="check" :level="3" @click="open(row, true)">编辑</PermissionButton></template></el-table-column>
    </el-table>
    <div class="foot-show"><el-pagination v-model:current-page="page" v-model:page-size="size" :total="total" :page-sizes="[20, 50, 100, 200]" layout="total, sizes, prev, pager, next" @current-change="load()" @size-change="load(true)" /></div>
    <el-dialog v-model="visible" :title="target ? '编辑设备' : '登记设备 · 单台 / 批量'" width="min(680px, 94vw)" :close-on-click-modal="false" :close-on-press-escape="!busy" :show-close="!busy">
      <div class="check-dialog">
        <el-alert v-if="formError" :title="formError" type="error" :closable="false" show-icon />
        <p class="muted">同批设备使用相同名称和位置；每台实物设备必须有独立编号。编号自动转为大写。</p>
        <el-form label-position="top" :disabled="busy">
          <template v-if="!target"><div class="form-grid"><el-form-item label="编号前缀（辅助生成）"><el-input v-model="form.prefix" maxlength="50" /></el-form-item><el-form-item label="起始序号"><el-input-number v-model="form.start" :min="1" :max="999999" /></el-form-item><el-form-item label="数量"><el-input-number v-model="form.count" :min="1" :max="200" /></el-form-item></div><el-button @click="generate">生成编号到下方</el-button></template>
          <el-form-item :label="target ? '设备编号（不可修改）' : '设备编号（每行一台，最多 200 台）'" required><el-input v-model="form.codes" :type="target ? 'text' : 'textarea'" :rows="5" :disabled="!!target" placeholder="SMT001&#10;SMT002" /></el-form-item>
          <el-form-item label="设备名称" required><el-input v-model="form.name" maxlength="100" show-word-limit /></el-form-item>
          <div class="form-grid"><el-form-item label="课别"><el-input v-model="form.section" maxlength="100" /></el-form-item><el-form-item label="线体"><el-input v-model="form.line" maxlength="100" /></el-form-item><el-form-item label="位置"><el-input v-model="form.location" maxlength="100" /></el-form-item></div>
          <el-form-item label="状态"><el-radio-group v-model="form.status"><el-radio value="active">启用</el-radio><el-radio value="inactive">停用</el-radio></el-radio-group></el-form-item>
        </el-form>
      </div>
      <template #footer><el-button :disabled="busy" @click="visible = false">取消</el-button><el-button type="primary" :loading="busy" @click="save">保存</el-button></template>
    </el-dialog>
    <el-dialog :model-value="!!detail" title="设备详情" width="min(620px, 94vw)" @close="detail = undefined"><el-descriptions v-if="detail" :column="1" border><el-descriptions-item label="编号 / 名称">{{ detail.code }} / {{ detail.name }}</el-descriptions-item><el-descriptions-item label="课别 / 线体 / 位置">{{ detail.section || '—' }} / {{ detail.line || '—' }} / {{ detail.location || '—' }}</el-descriptions-item><el-descriptions-item label="状态">{{ detail.status === 'active' ? '启用' : '停用' }}</el-descriptions-item><el-descriptions-item label="修订">{{ detail.revision }}</el-descriptions-item><el-descriptions-item label="最近更新">{{ formatTime(detail.updated_at) }}</el-descriptions-item></el-descriptions></el-dialog>
  </section>
</template>
