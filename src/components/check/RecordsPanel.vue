<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { checkApi, type Result } from '@/api/Check'
import ResourceSelect from './ResourceSelect.vue'
import RecordDetail from './RecordDetail.vue'
import { dateOffset, formatTime, resultLabels, resultType, usePagedList, validateDateRange } from './useCheck'
const dates = ref<string[]>([dateOffset(-1), dateOffset()])
const filters = reactive({ device_id: '', plan_id: '', overall_result: '' as Result | '', is_late: '', submitted_by: '' })
const recordId = ref('')
const { rows, total, page, size, loading, error, load } = usePagedList(q => {
  const [date_from, date_to] = validateDateRange(dates.value)
  return checkApi.records({ ...q, date_from, date_to, device_id: filters.device_id || undefined, plan_id: filters.plan_id || undefined, overall_result: filters.overall_result || undefined, is_late: filters.is_late ? filters.is_late === 'true' : undefined, submitted_by: filters.submitted_by || undefined })
})
onMounted(() => load())
</script>
<template>
  <section>
    <div class="toolbar"><el-date-picker v-model="dates" type="daterange" value-format="YYYY-MM-DD" start-placeholder="业务开始日期" end-placeholder="业务结束日期" :clearable="false" /><ResourceSelect v-model="filters.device_id" kind="devices" placeholder="全部设备" /><ResourceSelect v-model="filters.plan_id" kind="plans" placeholder="全部计划" /><el-select v-model="filters.overall_result" placeholder="全部人工结果" clearable><el-option label="合格" value="pass" /><el-option label="不合格" value="fail" /><el-option label="无法判断" value="undetermined" /></el-select><el-select v-model="filters.is_late" placeholder="按时 / 迟检" clearable><el-option label="按时" value="false" /><el-option label="迟检" value="true" /></el-select><el-input v-model="filters.submitted_by" placeholder="提交人工号" clearable /><el-button type="primary" plain :loading="loading" @click="load(true)">查询 / 刷新</el-button></div>
    <p class="muted filter-hint">时间范围按任务业务日期筛选，不是提交时间；本页仅包含已完成记录，漏检请查看任务页。</p>
    <el-alert v-if="error" :title="error" type="error" :closable="false" show-icon />
    <el-table v-else v-loading="loading" :data="rows" empty-text="此筛选范围内暂无完成记录" class="check-table"><el-table-column prop="business_date" label="业务日期" width="115" /><el-table-column label="设备" min-width="180"><template #default="{ row }"><strong>{{ row.device_code }}</strong><div class="muted">{{ row.device_name }}</div></template></el-table-column><el-table-column prop="plan_name" label="计划" min-width="160" /><el-table-column prop="slot_name" label="时段" width="95" /><el-table-column label="人工结果" width="110"><template #default="{ row }"><el-tag :type="resultType(row.overall_result)">{{ resultLabels[row.overall_result as Result] }}</el-tag></template></el-table-column><el-table-column label="时效" width="85"><template #default="{ row }"><el-tag :type="row.is_late ? 'warning' : 'success'">{{ row.is_late ? '迟检' : '按时' }}</el-tag></template></el-table-column><el-table-column prop="submitted_by_name" label="提交人" min-width="110" /><el-table-column label="提交时间" min-width="180"><template #default="{ row }">{{ formatTime(row.submitted_at) }}</template></el-table-column><el-table-column label="操作" width="100" fixed="right"><template #default="{ row }"><el-button type="primary" link @click="recordId = row.id">图文对照</el-button></template></el-table-column></el-table>
    <div class="foot-show"><el-pagination v-model:current-page="page" v-model:page-size="size" :total="total" :page-sizes="[20,50,100,200]" layout="total, sizes, prev, pager, next" @current-change="load()" @size-change="load(true)" /></div>
    <RecordDetail :record-id="recordId" @close="recordId = ''" />
  </section>
</template>
