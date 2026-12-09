<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { checkApi, type Access, type ImageMetadata, type Result, type SubmissionInput, type TaskDetail } from '@/api/Check'
import CheckImages from './CheckImages.vue'
import PermissionButton from '@/components/base/PermissionButton.vue'
import { confirmAction, errorInfo, errorText, formatTime, uuid } from './useCheck'
const props = defineProps<{ taskId: string; access: Access }>()
const emit = defineEmits<{ close: []; changed: []; record: [id: string] }>()
interface Entry { step_id: string; result: Result | ''; note: string; images: ImageMetadata[] }
interface Work { key: string; attemptedFingerprint: string; unknown: boolean; entries: Entry[] }
// In-memory only: closing/reopening a task retains the exact retry key and uploaded evidence.
const CACHE_LIMIT = 30
const cache = new Map<string, Work>()
const task = ref<TaskDetail>(), work = ref<Work>(), loading = ref(false), busy = ref(false), error = ref(''), cancelReason = ref(''), cancelVisible = ref(false)
const uploading = reactive(new Set<string>())
let sequence = 0
const results = computed(() => work.value?.entries.map(entry => ({ step_id: entry.step_id, result: entry.result as Result, note: entry.note.trim() || null, image_ids: entry.images.map(image => image.id), captured_at: null })) || [])
const fingerprint = computed(() => JSON.stringify(results.value))
watch(fingerprint, () => {
  const state = work.value
  if (state?.attemptedFingerprint && state.attemptedFingerprint !== fingerprint.value) {
    state.key = uuid(); state.attemptedFingerprint = ''
  }
}, { flush: 'sync' })
async function load() {
  if (!props.taskId) return
  const id = props.taskId, seq = ++sequence
  loading.value = true; error.value = ''; task.value = undefined; work.value = undefined
  try {
    const data = await checkApi.task(id)
    if (seq !== sequence) return
    task.value = data
    if (!cache.has(id)) {
      // 上限保护：超出后淘汰最早进入缓存的条目，避免长期挂页无限增长
      if (cache.size >= CACHE_LIMIT) {
        const oldest = cache.keys().next().value
        if (oldest !== undefined) cache.delete(oldest)
      }
      cache.set(id, reactive({ key: uuid(), attemptedFingerprint: '', unknown: false, entries: data.steps.map(step => ({ step_id: step.step_id, result: '' as const, note: '', images: [] })) }))
    }
    work.value = cache.get(id)
  } catch (e) { if (seq === sequence) error.value = errorText(e) }
  finally { if (seq === sequence) loading.value = false }
}
watch(() => props.taskId, () => {
  cancelVisible.value = false; cancelReason.value = ''
  if (props.taskId) void load(); else { sequence++; task.value = undefined; work.value = undefined }
}, { immediate: true })
const entryFor = (id: string) => work.value?.entries.find(entry => entry.step_id === id)
const executable = computed(() => props.access.can_execute && task.value?.status === 'pending')
async function inspectLatest() {
  if (!task.value) return
  busy.value = true
  try {
    task.value = await checkApi.task(task.value.id)
    if (task.value.record_id) emit('record', task.value.record_id)
    else if (task.value.status === 'pending') ElMessage.info('当前仍待完成；如刚发生超时，可使用未改动的内容重试。')
    emit('changed')
  } catch (e) { error.value = errorText(e) } finally { busy.value = false }
}
async function submit() {
  if (!task.value || !work.value || busy.value || uploading.size || !executable.value) return
  error.value = ''
  for (const step of task.value.steps) {
    const entry = entryFor(step.step_id)
    if (!entry?.result) { error.value = `请为「${step.name}」选择人工结果`; return }
    if (entry.result !== 'pass' && !entry.note.trim()) { error.value = `「${step.name}」不合格或无法判断时必须填写原因`; return }
    if (entry.images.length < step.min_photo_count || entry.images.length > 10) { error.value = `「${step.name}」现场图片需 ${step.min_photo_count}～10 张`; return }
  }
  if (!await confirmAction('最终提交后不可修改。确认所有步骤、人工结果和现场图片无误？超期提交将记为迟检。')) return
  busy.value = true
  const state = work.value
  if (state.attemptedFingerprint && state.attemptedFingerprint !== fingerprint.value) state.key = uuid()
  state.attemptedFingerprint = fingerprint.value
  const payload: SubmissionInput = { client_request_id: state.key, source: 'web', results: JSON.parse(fingerprint.value) as SubmissionInput['results'] }
  try {
    const response = await checkApi.submit(task.value.id, payload)
    state.unknown = false
    task.value.status = 'completed'; task.value.is_overdue = false; task.value.record_id = response.record_id; task.value.is_late = response.is_late; task.value.completed_at = response.submitted_at
    ElMessage.success(response.is_late ? '已提交，记录为迟检' : '点检已提交'); emit('changed'); emit('record', response.record_id)
  } catch (e) {
    const info = errorInfo(e); error.value = info.message
    state.unknown = !info.status || info.status >= 500
    if (info.status === 409) {
      // Never overwrite: fetch the task or the explicit accessible record from the conflict response.
      if (info.data?.existing_record_id) emit('record', info.data.existing_record_id)
      try { task.value = await checkApi.task(task.value.id); if (task.value.record_id && !info.data?.existing_record_id) emit('record', task.value.record_id); emit('changed') }
      catch (refreshError) { error.value += ` 最新任务读取失败：${errorText(refreshError)}` }
    }
  } finally { busy.value = false }
}
async function cancelTask() {
  if (!task.value || task.value.id !== props.taskId || !props.access.can_manage || task.value.status !== 'pending' || busy.value || uploading.size) return
  const id = task.value.id, seq = sequence, reason = cancelReason.value.trim()
  if (!reason) { error.value = '取消原因必填'; return }
  if (!await confirmAction('确认取消该待完成任务？取消原因将永久保留。')) return
  if (seq !== sequence || !task.value || task.value.id !== id || props.taskId !== id || !props.access.can_manage || task.value.status !== 'pending' || busy.value || uploading.size) return
  busy.value = true; error.value = ''
  try {
    const cancelled = await checkApi.cancelTask(id, task.value.revision, reason)
    if (seq === sequence && props.taskId === id) { task.value = cancelled; cancelVisible.value = false; cancelReason.value = '' }
    emit('changed'); ElMessage.success('任务已取消')
  } catch (e) {
    if (seq !== sequence || props.taskId !== id) return
    error.value = errorText(e); const info = errorInfo(e); if (info.data?.existing_record_id) emit('record', info.data.existing_record_id)
  } finally { busy.value = false }
}
async function close(done?: () => void) {
  if (busy.value || uploading.size) return
  if (executable.value && work.value?.entries.some(e => e.result || e.images.length || e.note) && !await confirmAction('尚未最终提交。本页会保留输入和重试标识，但刷新或离开点检页面会丢失本地填写内容。确认关闭详情？')) return
  done?.(); emit('close')
}
</script>
<template>
  <el-dialog :model-value="!!taskId" title="执行点检 · 任务快照" width="min(1040px, 96vw)" :close-on-click-modal="false" :before-close="close" destroy-on-close>
    <div v-loading="loading" class="check-dialog">
      <el-alert v-if="error" :title="error" type="error" :closable="false" show-icon /><el-button v-if="error && !task" @click="load">重试读取</el-button>
      <template v-if="task">
        <div class="detail-banner"><div><h2>{{ task.device_code }} · {{ task.device_name }}</h2><p>{{ task.plan_name }} / {{ task.slot_name }} · {{ task.business_date }}</p></div><el-tag :type="task.status === 'completed' ? 'success' : task.status === 'cancelled' ? 'info' : task.is_overdue ? 'danger' : 'primary'">{{ task.status === 'completed' ? '已完成' : task.status === 'cancelled' ? '已取消' : task.is_overdue ? '逾期未检' : '待完成' }}</el-tag></div>
        <el-descriptions :column="1" border><el-descriptions-item label="开始 / 截止">{{ formatTime(task.opens_at) }} / {{ formatTime(task.due_at) }}</el-descriptions-item><el-descriptions-item label="设备位置">{{ task.section || '—' }} / {{ task.line || '—' }} / {{ task.device_location || '—' }}</el-descriptions-item><el-descriptions-item label="绑定模板">{{ task.template_name }} · {{ task.template_version_id }}</el-descriptions-item><el-descriptions-item v-if="task.cancel_reason" label="取消原因">{{ task.cancel_reason }}</el-descriptions-item></el-descriptions>
        <el-alert v-if="task.is_overdue" title="此任务已逾期，仍可完成；最终提交将记为迟检，不会移到新周期。" type="warning" :closable="false" />
        <el-alert v-if="work?.unknown" title="上次提交结果未知。请先核对最新任务 / 记录，或保持原内容重试（保留同一请求标识）。修改内容后会使用新标识，但不会覆盖已产生的记录。" type="warning" :closable="false" show-icon />
        <div class="dialog-actions"><el-button :disabled="busy || !!uploading.size" @click="inspectLatest">核对最新任务 / 记录</el-button><el-button v-if="task.record_id" type="primary" @click="emit('record', task.record_id)">查看现有记录</el-button><PermissionButton v-if="task.status === 'pending'" type="danger" plain :allowed="access.can_manage" module="check" :level="3" :disabled="busy || !!uploading.size" @click="cancelReason = ''; cancelVisible = true">取消任务</PermissionButton></div>
        <p class="muted">严格按以下历史 SOP 操作，不使用最新模板替换。人工判定不等于 AI 结果。</p>
        <div v-for="step in task.steps" :key="step.step_id" class="step-card"><h3>{{ step.step_order }}. {{ step.name }}</h3><h4>SOP 操作说明</h4><p class="text-block">{{ step.sop }}</p><h4>验收标准</h4><p class="text-block">{{ step.acceptance_criteria }}</p><h4>标准图</h4><CheckImages :images="step.standard_images" />
          <template v-if="entryFor(step.step_id) && executable"><el-form label-position="top" :disabled="busy"><el-form-item label="人工结果（必选）" required><el-radio-group v-model="entryFor(step.step_id)!.result"><el-radio value="pass">合格</el-radio><el-radio value="fail">不合格</el-radio><el-radio value="undetermined">无法判断</el-radio></el-radio-group></el-form-item><el-form-item :label="entryFor(step.step_id)!.result === 'pass' ? '备注（可选）' : '原因（不合格 / 无法判断时必填）'"><el-input v-model="entryFor(step.step_id)!.note" type="textarea" :rows="2" maxlength="2000" show-word-limit /></el-form-item></el-form><h4>现场图片 · 已上传 {{ entryFor(step.step_id)!.images.length }} / 至少 {{ step.min_photo_count }} 张</h4><CheckImages v-model:images="entryFor(step.step_id)!.images" editable purpose="evidence" :scope-id="task.id" :disabled="busy" @busy="$event ? uploading.add(step.step_id) : uploading.delete(step.step_id)" /></template>
        </div>
        <div v-if="executable" class="dialog-actions"><el-button type="primary" size="large" :loading="busy" :disabled="!!uploading.size" @click="submit">最终提交点检</el-button><span class="muted">仅提交各步骤已成功上传的图片；提交后不可修改。</span></div>
        <div v-if="cancelVisible && access.can_manage && task.status === 'pending'" class="step-card"><h3>取消任务</h3><el-input v-model="cancelReason" type="textarea" maxlength="500" show-word-limit placeholder="请说明取消原因（必填）" :disabled="busy" /><div class="dialog-actions"><el-button :disabled="busy" @click="cancelVisible = false">返回</el-button><el-button type="danger" :loading="busy" :disabled="busy || !!uploading.size" @click="cancelTask">确认取消任务</el-button></div></div>
      </template>
    </div>
  </el-dialog>
</template>
