<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { checkApi, type Plan, type PlanInput, type PlanSummary, type Preview, type Schedule, type Slot } from '@/api/Check'
import ResourceSelect from './ResourceSelect.vue'
import PermissionButton from '@/components/base/PermissionButton.vue'
import { permissionHint } from '@/constants/permissions'
import { confirmAction, dateOffset, errorInfo, errorText, formatTime, usePagedList, uuid, validateDateRange } from './useCheck'
const props = defineProps<{ canManage: boolean }>()
const emit = defineEmits<{ changed: [] }>()
const filters = reactive({ keyword: '', status: '' as '' | 'active' | 'paused' })
const { rows, total, page, size, loading, error, load } = usePagedList(q => checkApi.plans({ ...q, keyword: filters.keyword || undefined, status: filters.status || undefined }))
const visible = ref(false), target = ref<Plan>(), busy = ref(false), formError = ref(''), conflict = ref(false)
const shiftOptions = [
  { name: '白班', start: '07:00', due: '08:00', hours: '08:00–20:00' },
  { name: '夜班', start: '19:00', due: '20:00', hours: '20:00–次日 08:00' },
] as const
const shiftFor = (item: Slot) => shiftOptions.find(option => option.start === item.start_time)
const slotLabel = (item: Slot) => shiftFor(item)?.name || `旧自定义：${item.name}`
const slot = (option: typeof shiftOptions[number] = shiftOptions[0]): Slot => ({ slot_id: uuid(), name: option.name, start_time: option.start, due_time: option.due, due_day_offset: 0 })
const initialSchedule = (): Schedule => ({ mode: 'shift', timezone: 'Asia/Shanghai', start_date: dateOffset(), end_date: null, interval_days: 1, excluded_dates: [], slots: shiftOptions.map(option => slot(option)) })
const form = reactive<PlanInput>({ name: '', template_id: '', template_version_id: '', device_ids: [], status: 'paused', schedule: initialSchedule() })
const previewDates = ref<string[]>([dateOffset(), dateOffset(6)]), preview = ref<Preview>(), previewSignature = ref(''), saved = ref('')
const needsReselection = ref(false)
// Keep identity and edited deadlines when an existing 07/19 slot is unchecked and reselected.
const slotCache = new Map<string, Slot>()
const selectedStarts = computed(() => needsReselection.value ? [] : form.schedule.slots.map(item => item.start_time))
const excludedDates = computed({ get: () => form.schedule.excluded_dates, set: (value: string[] | null) => { form.schedule.excluded_dates = value ?? [] } })
function body(): PlanInput {
  return {
    name: form.name.trim(), template_id: form.template_id, template_version_id: form.template_version_id,
    device_ids: [...form.device_ids], status: 'paused',
    schedule: {
      mode: form.schedule.mode, timezone: 'Asia/Shanghai', start_date: form.schedule.start_date,
      end_date: form.schedule.end_date || null, interval_days: form.schedule.mode === 'shift' ? 1 : form.schedule.interval_days,
      excluded_dates: [...form.schedule.excluded_dates].sort(),
      slots: form.schedule.slots.map(s => ({ slot_id: s.slot_id, name: s.name.trim(), start_time: s.start_time, due_time: s.due_time, due_day_offset: s.due_day_offset })),
    },
  }
}
const signature = computed(() => JSON.stringify(body()))
const dirty = computed(() => signature.value !== saved.value)
const previewCurrent = computed(() => !!preview.value && previewSignature.value === signature.value + JSON.stringify(previewDates.value))
const locked = computed(() => busy.value || conflict.value || !props.canManage)
function fill(plan: Plan) {
  target.value = plan
  const copy = structuredClone(plan)
  Object.assign(form, copy, { schedule: { ...copy.schedule, excluded_dates: copy.schedule.excluded_dates ?? [] } })
  const slots = form.schedule.slots
  needsReselection.value = !slots.length || slots.length > 2 || slots.some(item => !shiftFor(item)) || new Set(slots.map(item => item.start_time)).size !== slots.length || (form.schedule.mode === 'day_interval' && slots.length !== 1)
  slotCache.clear(); saved.value = signature.value; preview.value = undefined; conflict.value = false
}
function create() {
  if (busy.value || !props.canManage) return
  target.value = undefined; Object.assign(form, { name: '', template_id: '', template_version_id: '', device_ids: [], status: 'paused', schedule: initialSchedule() })
  slotCache.clear(); needsReselection.value = false; saved.value = signature.value; formError.value = ''; preview.value = undefined; conflict.value = false; visible.value = true
}
async function open(plan: PlanSummary) {
  if (busy.value) return
  busy.value = true; formError.value = ''
  try { fill(await checkApi.plan(plan.id)); visible.value = true }
  catch (e) { error.value = errorText(e) } finally { busy.value = false }
}
function applyShifts(starts: string[]) {
  for (const item of form.schedule.slots) if (shiftFor(item) && form.schedule.slots.filter(other => other.start_time === item.start_time).length === 1) slotCache.set(item.start_time, item)
  form.schedule.slots = shiftOptions.filter(option => starts.includes(option.start)).map(option => slotCache.get(option.start) || slot(option))
  needsReselection.value = false
  formError.value = ''; preview.value = undefined
}
async function changeShifts(value: unknown) {
  if (locked.value || !Array.isArray(value)) return
  const starts = shiftOptions.filter(option => value.includes(option.start)).map(option => option.start)
  if (form.schedule.mode === 'day_interval' && starts.length > 1) return
  busy.value = true
  try {
    if (needsReselection.value && !await confirmAction('确认按勾选的白班 / 夜班替换旧自定义时段？新班次在业务日期 07:00 / 19:00 开放，默认截止 08:00 / 20:00；已有唯一的 07/19 时段保留标识和截止。其他旧时段将移除，已开始任务不变。')) return
    if (!props.canManage || conflict.value) return
    applyShifts(starts)
  } catch (e) { formError.value = errorText(e) } finally { busy.value = false }
}
async function changeMode(value: Schedule['mode']) {
  if (locked.value || value === form.schedule.mode) return
  busy.value = true
  try {
    const keepFirst = !needsReselection.value && value === 'day_interval' && form.schedule.slots.length > 1
    if (keepFirst && !await confirmAction('每 N 天模式只能选择一个班次，将只保留当前第一个班次；已有任务不受影响。继续？')) return
    if (!props.canManage || conflict.value) return
    form.schedule.mode = value; form.schedule.interval_days = 1
    // Never convert legacy slots merely by changing the recurrence mode.
    if (keepFirst) applyShifts([form.schedule.slots[0]!.start_time])
  } catch (e) { formError.value = errorText(e) } finally { busy.value = false }
}
function isDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const time = Date.parse(`${value}T00:00:00Z`)
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value
}
function holidayDisabled(date: Date): boolean {
  const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  return value < form.schedule.start_date || !!(form.schedule.end_date && value > form.schedule.end_date)
}
function validate(withName: boolean) {
  if (needsReselection.value) throw new Error('旧自定义时段尚未转换，请明确重新勾选白班 / 夜班并确认后再保存或预览')
  const data = body(), s = data.schedule
  if (withName && (!data.name || !data.template_id || !data.template_version_id)) throw new Error('请填写计划名称并选择模板的具体发布版本')
  if (!data.device_ids.length || data.device_ids.length > 1000) throw new Error('请选择 1～1000 台设备')
  if (!isDate(s.start_date) || (s.end_date && (!isDate(s.end_date) || s.end_date < s.start_date))) throw new Error('开始日期必填且须为有效日期，结束日期不能早于开始日期')
  if (s.excluded_dates.length > 3660) throw new Error('休假日期最多 3660 个')
  if (new Set(s.excluded_dates).size !== s.excluded_dates.length) throw new Error('休假日期不能重复')
  if (s.excluded_dates.some(date => !isDate(date) || date < s.start_date || !!(s.end_date && date > s.end_date))) throw new Error('每个休假日期须为有效日期，且在计划开始至结束日期范围内（含边界）')
  if (!['shift', 'day_interval'].includes(s.mode)) throw new Error('请选择有效周期模式')
  if (!Number.isInteger(s.interval_days) || s.interval_days < 1 || s.interval_days > 365) throw new Error('周期天数须为 1～365 的整数')
  if (!s.slots.length || s.slots.length > 2 || (s.mode === 'day_interval' && s.slots.length !== 1)) throw new Error('请至少选择白班或夜班；每 N 天模式只能选择一个班次')
  if (s.slots.some(item => !shiftFor(item)) || new Set(s.slots.map(item => item.start_time)).size !== s.slots.length) throw new Error('班次只能为不重复的白班 / 夜班，开放时间固定为 07:00 / 19:00')
  if (s.slots.some(item => !item.slot_id) || new Set(s.slots.map(item => item.slot_id)).size !== s.slots.length) throw new Error('班次标识缺失或重复，请重新载入计划')
  const minute = (value: string) => { if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) throw new Error('开放、截止时间必填且须为有效时间'); const [h, m] = value.split(':').map(Number); return h! * 60 + m! }
  const windows = s.slots.map(item => {
    if (!item.name.trim()) throw new Error('班次名称缺失，请重新载入计划')
    if (item.due_day_offset !== 0 && item.due_day_offset !== 1) throw new Error('截止日期只能选择业务当日或次日')
    const start = minute(item.start_time), end = minute(item.due_time) + item.due_day_offset * 1440
    if (end <= start || end - start > 1440) throw new Error(`「${slotLabel(item)}」截止必须晚于开放，且不能超过 24 小时；跨日请选次日`)
    return { start, end }
  })
  const hasAdjacentBusinessDate = !s.end_date || (Date.parse(s.end_date) - Date.parse(s.start_date)) / 86400000 >= s.interval_days
  const dayOffsets = hasAdjacentBusinessDate ? [-s.interval_days, 0, s.interval_days] : [0]
  for (let i = 0; i < windows.length; i++) for (let j = 0; j < windows.length; j++) for (const day of dayOffsets) {
    if (i === j && day === 0) continue
    const a = windows[i]!, b = windows[j]!, offset = day * 1440
    if (a.start < b.end + offset && b.start + offset < a.end) throw new Error('时段存在重叠（含跨日及相邻业务日期），请调整截止时间')
  }
  return data
}
function previewSlotLabel(item: Preview['items'][number]): string {
  const configured = form.schedule.slots.find(s => s.slot_id === item.slot_id)
  return configured ? slotLabel(configured) : item.slot_name
}
async function doPreview() {
  if (locked.value) return
  formError.value = ''; preview.value = undefined
  try {
    const data = validate(false), [from_date, to_date] = validateDateRange(previewDates.value, 31)
    busy.value = true
    const key = signature.value + JSON.stringify(previewDates.value)
    preview.value = await checkApi.preview({ schedule: data.schedule, device_ids: data.device_ids, from_date, to_date }); previewSignature.value = key
  } catch (e) { formError.value = errorText(e) } finally { busy.value = false }
}
async function save() {
  if (locked.value) return
  formError.value = ''
  try {
    const data = validate(true)
    busy.value = true
    if (!await confirmAction('保存为暂停状态？若计划原为启用，将停止新的时段派检；已开始任务不改变。保存后请预览并手动启用。')) return
    if (!props.canManage || conflict.value) return
    const plan = target.value ? await checkApi.updatePlan(target.value.id, { ...data, expected_revision: target.value.revision }) : await checkApi.createPlan({ ...data, status: 'paused' })
    fill(plan); ElMessage.success('已保存为暂停计划，请预览后启用'); await load(); emit('changed')
  } catch (e) { formError.value = errorText(e); if (errorInfo(e).status === 409) conflict.value = true } finally { busy.value = false }
}
async function enable() {
  if (locked.value || needsReselection.value || !target.value || target.value.status !== 'paused' || dirty.value || !previewCurrent.value) return
  formError.value = ''; busy.value = true
  try {
    if (!await confirmAction('启用此计划？须提前在白班 07:00 / 夜班 19:00 开放前启用，开放后启用不补当班；已开始任务不变。以服务端生效时间为准。')) return
    if (!props.canManage || conflict.value || dirty.value || !previewCurrent.value) return
    fill(await checkApi.updatePlan(target.value.id, { expected_revision: target.value.revision, status: 'active' })); await load(); emit('changed'); ElMessage.success('计划已启用')
  } catch (e) { formError.value = errorText(e); if (errorInfo(e).status === 409) conflict.value = true } finally { busy.value = false }
}
async function pause(plan: PlanSummary) {
  if (busy.value || !props.canManage) return
  busy.value = true
  try {
    if (!await confirmAction('暂停此计划？已开始任务仍需完成，免检须单独取消并填写原因。') || !props.canManage) return
    await checkApi.updatePlan(plan.id, { expected_revision: plan.revision, status: 'paused' }); await load(); emit('changed')
  } catch (e) { error.value = errorText(e) } finally { busy.value = false }
}
async function reload() { if (!busy.value && target.value && await confirmAction('丢弃当前未保存内容，载入最新计划？')) await open(target.value) }
async function beforeClose(done: () => void) { if (!busy.value && (!dirty.value || await confirmAction('计划尚未保存，确认放弃修改？'))) done() }
onMounted(() => load())
</script>
<template>
  <section>
    <div class="toolbar">
      <el-input v-model="filters.keyword" class="search-box" aria-label="搜索计划名称" placeholder="搜索计划名称" clearable @keyup.enter="load(true)" />
      <el-select v-model="filters.status" aria-label="计划状态" placeholder="全部状态" clearable><el-option value="active" label="启用" /><el-option value="paused" label="暂停" /></el-select>
      <el-button type="primary" plain :loading="loading" @click="load(true)">查询</el-button>
      <PermissionButton type="primary" round :allowed="canManage" module="check" :level="3" :disabled="busy" @click="create">创建计划</PermissionButton>
    </div>
    <el-alert v-if="error" :title="error" type="error" :closable="false" show-icon />
    <el-table v-else v-loading="loading || busy" :data="rows" empty-text="暂无点检计划" class="check-table">
      <el-table-column prop="name" label="计划名称" min-width="190" />
      <el-table-column label="关联设备" width="150"><template #default="{ row }">{{ row.active_device_count }} 启用 / {{ row.device_count }} 台</template></el-table-column>
      <el-table-column label="周期 / 业务归属日期范围" min-width="230"><template #default="{ row }">
        <div>{{ row.schedule.mode === 'shift' ? '每天' : `每 ${row.schedule.interval_days} 天` }} · {{ row.schedule.start_date }} 至 {{ row.schedule.end_date || '长期' }}</div>
        <small>休假排除 {{ row.schedule.excluded_dates?.length || 0 }} 天（按业务日期）</small>
      </template></el-table-column>
      <el-table-column label="班次 / 提前开放 / 点检截止" min-width="310"><template #default="{ row }">
        <div v-for="item in row.schedule.slots" :key="item.slot_id">{{ slotLabel(item) }} · 业务当日 {{ item.start_time }} 开放 → {{ item.due_day_offset ? '次日' : '业务当日' }} {{ item.due_time }} 截止</div>
        <small>夜班归属开班当日，跨午夜不改变业务日期</small>
      </template></el-table-column>
      <el-table-column label="状态" width="90"><template #default="{ row }"><el-tag :type="row.status === 'active' ? 'success' : 'info'">{{ row.status === 'active' ? '启用' : '暂停' }}</el-tag></template></el-table-column>
      <el-table-column label="生效时间" min-width="180"><template #default="{ row }">{{ formatTime(row.effective_at) }}</template></el-table-column>
      <el-table-column label="操作" width="180" fixed="right"><template #default="{ row }"><el-button link type="primary" :disabled="busy" @click="open(row)">{{ canManage ? '配置 / 预览' : '查看详情' }}</el-button><PermissionButton v-if="row.status === 'active'" link type="warning" :allowed="canManage" module="check" :level="3" :disabled="busy" @click="pause(row)">暂停</PermissionButton></template></el-table-column>
    </el-table>
    <div class="foot-show"><el-pagination v-model:current-page="page" v-model:page-size="size" :total="total" :page-sizes="[20,50,100]" layout="total, sizes, prev, pager, next" @current-change="load()" @size-change="load(true)" /></div>
    <el-dialog v-model="visible" :title="target ? '点检计划详情' : '创建点检计划'" width="min(1000px, 96vw)" :close-on-click-modal="false" :before-close="beforeClose" destroy-on-close>
      <div class="check-dialog">
        <el-alert title="须提前在白班 07:00 / 夜班 19:00 开放前启用；开放后启用不补当班，已开始任务不变。时间均为 Asia/Shanghai，暂停不会免除已开始任务。" type="info" :closable="false" show-icon />
        <el-alert v-if="formError" :title="formError" type="error" :closable="false" show-icon />
        <p v-if="target" class="muted">修订 {{ target.revision }} · {{ target.status === 'active' ? '启用' : '暂停' }} · 生效 {{ formatTime(target.effective_at) }}</p>
        <el-form label-position="top" :disabled="locked">
          <el-form-item label="计划名称" required><el-input v-model="form.name" aria-label="计划名称" maxlength="100" /></el-form-item>
          <div class="form-grid">
            <el-form-item label="模板（仅已发布）" required><ResourceSelect v-model="form.template_id" kind="templates" placeholder="选择模板" :disabled="locked" @change="form.template_version_id = ''" /></el-form-item>
            <el-form-item label="固定发布版本" required><ResourceSelect v-model="form.template_version_id" kind="versions" :template-id="form.template_id" placeholder="选择具体版本" :disabled="locked || !form.template_id" /></el-form-item>
          </div>
          <el-form-item label="关联设备（最多 1000 台，停用设备不派发新任务）" required><ResourceSelect v-model="form.device_ids" kind="devices" multiple placeholder="搜索编号 / 名称并多选设备" :disabled="locked" /></el-form-item>
          <el-form-item label="周期模式"><el-radio-group :model-value="form.schedule.mode" aria-label="周期模式" @update:model-value="changeMode($event as Schedule['mode'])"><el-radio value="shift">每天 / 白夜班</el-radio><el-radio value="day_interval">每 N 个自然日</el-radio></el-radio-group></el-form-item>
          <div class="form-grid">
            <el-form-item label="开始业务日期（周期锚点）" required><el-date-picker v-model="form.schedule.start_date" aria-label="开始业务日期（周期锚点）" type="date" value-format="YYYY-MM-DD" :clearable="false" /></el-form-item>
            <el-form-item label="结束业务日期（含当日，可空）"><el-date-picker v-model="form.schedule.end_date" aria-label="结束业务日期（含当日，可空）" type="date" value-format="YYYY-MM-DD" /></el-form-item>
            <el-form-item v-if="form.schedule.mode === 'day_interval'" label="每 N 天"><el-input-number v-model="form.schedule.interval_days" aria-label="周期天数" :min="1" :max="365" :precision="0" /></el-form-item>
          </div>
          <el-form-item label="休假业务日期（多选，最多 3660 天）">
            <el-date-picker v-model="excludedDates" class="holiday-picker" aria-label="休假业务日期，多选" type="dates" value-format="YYYY-MM-DD" format="YYYY-MM-DD" placeholder="选择需排除的业务日期" :disabled-date="holidayDisabled" />
          </el-form-item>
          <p class="muted">已选 {{ excludedDates.length }} 天。按业务归属日期排除该日白班和夜班；夜班跨至次日仍归属开班当日。休假不改变每 N 天的周期锚点，预览由后端跳过休假日期。</p>
          <el-alert v-if="needsReselection" title="此计划使用旧自定义时段，原配置未改动。请重新勾选白班 / 夜班并确认替换后再保存或预览；仅改日期或周期不会自动转换。" type="warning" :closable="false" show-icon />
          <el-form-item label="选择班次（至少一班；每 N 天只能一班）" required>
            <el-checkbox-group :model-value="selectedStarts" :max="form.schedule.mode === 'day_interval' ? 1 : 2" aria-label="选择白班或夜班" @update:model-value="changeShifts">
              <el-checkbox v-for="option in shiftOptions" :key="option.start" :value="option.start">{{ option.name }}（{{ option.hours }}）</el-checkbox>
            </el-checkbox-group>
          </el-form-item>
          <p class="muted">生成 / 提前开放时间固定为白班 07:00、夜班 19:00。默认点检截止为业务当日 08:00 / 20:00，可调整；截止是点检期限，不是下班时间。每 N 天模式切换班次时，请先取消原勾选。</p>
          <div v-for="(item, index) in form.schedule.slots" :key="item.slot_id" class="step-card">
            <div class="section-heading"><h4>{{ slotLabel(item) }}<span v-if="shiftFor(item)"> · {{ shiftFor(item)?.hours }}</span></h4></div>
            <p class="muted">{{ item.name }} · 业务日期为开班当日</p>
            <div class="form-grid">
              <el-form-item :label="needsReselection ? '原开放时间（只读）' : '生成 / 提前开放时间（只读）'" :for="`plan-slot-open-${index}`"><el-input :id="`plan-slot-open-${index}`" :model-value="item.start_time" readonly :aria-label="`${slotLabel(item)}生成 / 提前开放时间，只读`" /></el-form-item>
              <el-form-item label="点检截止时间（不是下班时间）" :for="`plan-slot-due-${index}`" required><el-time-picker :id="`plan-slot-due-${index}`" v-model="item.due_time" :aria-label="`${slotLabel(item)}点检截止时间`" format="HH:mm" value-format="HH:mm" :clearable="false" :disabled="locked || needsReselection" /></el-form-item>
              <el-form-item label="截止归属日期" :for="`plan-slot-day-${index}`"><el-select :id="`plan-slot-day-${index}`" v-model="item.due_day_offset" :aria-label="`${slotLabel(item)}截止归属日期`" :disabled="locked || needsReselection"><el-option :value="0" label="业务当日" /><el-option :value="1" label="次日（跨日）" /></el-select></el-form-item>
            </div>
          </div>
        </el-form>
        <template>
          <p v-if="!canManage" class="muted">{{ permissionHint('check', 3) }}</p>
          <div class="step-card">
            <h3>周期预览</h3><p class="muted">按当前启用设备演算，由后端排除休假业务日期，不代表任务已生成。预览最多 31 个自然日；夜班归属开班当日。</p>
            <div class="dialog-actions"><el-date-picker v-model="previewDates" :disabled="locked" aria-label="预览业务日期范围" type="daterange" value-format="YYYY-MM-DD" start-placeholder="开始业务日期" end-placeholder="结束业务日期" :clearable="false" /><PermissionButton type="primary" plain :allowed="canManage" module="check" :level="3" :disabled="locked || needsReselection" @click="doPreview">预览周期</PermissionButton></div>
            <el-alert v-if="preview && !previewCurrent" title="配置或预览日期已改变，请重新预览后再启用。" type="warning" :closable="false" />
            <template v-if="preview && previewCurrent">
              <p>启用设备 {{ preview.active_device_count }} 台 · 预计任务 {{ preview.expected_task_count }} 条</p>
              <el-table :data="preview.items" max-height="320" empty-text="此日期范围内没有有效班次（已排除休假）">
                <el-table-column prop="business_date" label="业务归属日期" width="125" />
                <el-table-column label="班次" width="100"><template #default="{ row }">{{ previewSlotLabel(row) }}</template></el-table-column>
                <el-table-column label="生成 / 提前开放" min-width="175"><template #default="{ row }">{{ formatTime(row.opens_at) }}</template></el-table-column>
                <el-table-column label="点检截止" min-width="175"><template #default="{ row }">{{ formatTime(row.due_at) }}</template></el-table-column>
                <el-table-column prop="device_count" label="台数" width="75" />
              </el-table>
            </template>
          </div>
          <div class="dialog-actions"><el-button v-if="target" :disabled="busy" @click="reload">重新载入</el-button><PermissionButton type="primary" :allowed="canManage" module="check" :level="3" :disabled="locked || needsReselection" @click="save">保存为暂停</PermissionButton><PermissionButton v-if="target?.status === 'paused'" type="success" :allowed="canManage" module="check" :level="3" :disabled="locked || needsReselection || dirty || !previewCurrent" @click="enable">启用计划</PermissionButton></div>
          <p class="muted">启用前须保存配置并重新预览，且提前在 07:00 / 19:00 开放前启用；开放后启用不补当班，已开始任务不变。以服务端生效时间为准。</p>
        </template>
      </div>
    </el-dialog>
  </section>
</template>
<style scoped>
.holiday-picker { width: 100%; max-width: 100%; }
</style>
