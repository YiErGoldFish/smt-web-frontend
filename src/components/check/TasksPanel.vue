<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { checkApi, type Access, type ResourceQuery, type TaskStatus } from '@/api/Check'
import ResourceSelect from './ResourceSelect.vue'
import TaskDetail from './TaskDetail.vue'
import RecordDetail from './RecordDetail.vue'
import { dateOffset, formatTime, usePagedList, validateDateRange } from './useCheck'
const props = defineProps<{ access: Access }>()
const emit = defineEmits<{ filter: [query: ResourceQuery]; changed: [] }>()
const dates = ref<string[]>([dateOffset(-1), dateOffset()])
const filters = reactive({ device_id: '', plan_id: '', status: '' as TaskStatus | '', overdue_only: false })
const generation = ref<{ generation_delayed: boolean; generation_checked_through: string | null }>()
const taskId = ref(''), recordId = ref('')
let generationSequence = 0
const { rows, total, page, size, loading, error, load } = usePagedList(async q => {
  const sequence = ++generationSequence
  const [date_from, date_to] = validateDateRange(dates.value)
  const resource: ResourceQuery = { date_from, date_to, device_id: filters.device_id || undefined, plan_id: filters.plan_id || undefined }
  emit('filter', resource)
  const data = await checkApi.tasks({ ...q, ...resource, status: filters.overdue_only ? 'pending' : filters.status || undefined, overdue_only: filters.overdue_only })
  if (sequence === generationSequence) generation.value = data
  return data
})
function changed() { void load(); emit('changed') }
onMounted(() => load())
defineExpose({ refresh: () => load() })
</script>
<template>
  <section>
    <div class="toolbar"><el-date-picker v-model="dates" type="daterange" value-format="YYYY-MM-DD" start-placeholder="业务开始日期" end-placeholder="业务结束日期" :clearable="false" /><ResourceSelect v-model="filters.device_id" kind="devices" placeholder="全部设备" /><ResourceSelect v-model="filters.plan_id" kind="plans" placeholder="全部计划" /><el-select v-model="filters.status" clearable placeholder="全部任务状态" :disabled="filters.overdue_only"><el-option value="pending" label="待完成" /><el-option value="completed" label="已完成" /><el-option value="cancelled" label="已取消" /></el-select><el-checkbox v-model="filters.overdue_only">仅逾期未检</el-checkbox><el-button type="primary" plain :loading="loading" @click="load(true)">查询 / 刷新</el-button></div>
    <p class="muted filter-hint">按业务日期查询，默认昨天至今天以覆盖跨日夜班。逾期未检来自任务，不从完成记录推断。</p>
    <el-alert v-if="generation?.generation_delayed" :title="`应检数据生成中，空列表不代表没有漏检。已确认派检至：${formatTime(generation.generation_checked_through)}`" type="warning" :closable="false" show-icon />
    <el-alert v-if="error" :title="error" type="error" :closable="false" show-icon />
    <el-table v-else v-loading="loading" :data="rows" :empty-text="generation?.generation_delayed ? '应检数据生成中，请稍后刷新' : '此筛选范围内暂无任务'" class="check-table"><el-table-column prop="business_date" label="业务日期" width="115" /><el-table-column label="设备" min-width="190"><template #default="{ row }"><strong>{{ row.device_code }}</strong><div class="muted">{{ row.device_name }}</div></template></el-table-column><el-table-column prop="plan_name" label="计划" min-width="170" /><el-table-column prop="slot_name" label="时段" width="100" /><el-table-column label="截止时间" min-width="180"><template #default="{ row }">{{ formatTime(row.due_at) }}</template></el-table-column><el-table-column label="状态" width="120"><template #default="{ row }"><el-tag :type="row.status === 'completed' ? 'success' : row.status === 'cancelled' ? 'info' : row.is_overdue ? 'danger' : 'primary'" round>{{ row.status === 'completed' ? (row.is_late ? '已完成 · 迟检' : '已完成') : row.status === 'cancelled' ? '已取消' : row.is_overdue ? '逾期未检' : '待完成' }}</el-tag></template></el-table-column><el-table-column label="操作" width="145" fixed="right"><template #default="{ row }"><el-button type="primary" link @click="taskId = row.id">{{ row.status === 'pending' && access.can_execute ? '执行点检' : '任务详情' }}</el-button><el-button v-if="row.record_id" type="primary" link @click="recordId = row.record_id">记录</el-button></template></el-table-column></el-table>
    <div class="foot-show"><el-pagination v-model:current-page="page" v-model:page-size="size" :total="total" :page-sizes="[20,50,100,200]" layout="total, sizes, prev, pager, next" @current-change="load()" @size-change="load(true)" /></div>
    <TaskDetail :task-id="taskId" :access="access" @close="taskId = ''" @changed="changed" @record="recordId = $event" /><RecordDetail :record-id="recordId" @close="recordId = ''" />
  </section>
</template>
