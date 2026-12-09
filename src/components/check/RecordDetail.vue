<script setup lang="ts">
import { ref, watch } from 'vue'
import { checkApi, type CheckRecord } from '@/api/Check'
import CheckImages from './CheckImages.vue'
import { errorText, formatTime, resultLabels, resultType } from './useCheck'
const props = defineProps<{ recordId: string }>()
const emit = defineEmits<{ close: [] }>()
const record = ref<CheckRecord>(), loading = ref(false), error = ref('')
let sequence = 0
async function load() {
  const seq = ++sequence; loading.value = true; error.value = ''; record.value = undefined
  try { const data = await checkApi.record(props.recordId); if (seq === sequence) record.value = data }
  catch (e) { if (seq === sequence) error.value = errorText(e) } finally { if (seq === sequence) loading.value = false }
}
watch(() => props.recordId, () => { if (props.recordId) void load() }, { immediate: true })
const resultFor = (id: string) => record.value?.results.find(result => result.step_id === id)
</script>
<template>
  <el-dialog :model-value="!!recordId" title="点检记录 · 历史快照" width="min(1060px, 96vw)" destroy-on-close @close="emit('close')">
    <div v-loading="loading" class="check-dialog">
      <el-alert v-if="error" :title="error" type="error" show-icon :closable="false" /><el-button v-if="error" @click="load">重试读取</el-button>
      <template v-if="record">
        <div class="detail-banner"><div><h2>{{ record.device_code }} · {{ record.device_name }}</h2><p>{{ record.plan_name }} / {{ record.slot_name }} · 业务日期 {{ record.business_date }}</p></div><div><el-tag :type="resultType(record.overall_result)" size="large">人工结果：{{ resultLabels[record.overall_result] }}</el-tag><el-tag :type="record.is_late ? 'warning' : 'success'">{{ record.is_late ? '迟检' : '按时' }}</el-tag></div></div>
        <el-descriptions :column="1" border><el-descriptions-item label="提交人">{{ record.submitted_by_name }}（{{ record.submitted_by }}） · {{ record.source === 'web' ? 'Web' : '安卓' }}</el-descriptions-item><el-descriptions-item label="提交时间 / 截止">{{ formatTime(record.submitted_at) }} / {{ formatTime(record.due_at) }}</el-descriptions-item><el-descriptions-item label="设备位置">{{ record.task_snapshot.section || '—' }} / {{ record.task_snapshot.line || '—' }} / {{ record.task_snapshot.device_location || '—' }}</el-descriptions-item><el-descriptions-item label="绑定模板版本">{{ record.template_name }} · {{ record.template_version_id }}</el-descriptions-item><el-descriptions-item label="记录编号">{{ record.id }}</el-descriptions-item></el-descriptions>
        <p class="muted">以下 SOP、标准图片和现场照片均为当时快照。最终记录不可覆盖修改；人工结果与是否完成分别记录。</p>
        <div v-for="step in record.task_snapshot.steps" :key="step.step_id" class="step-card"><div class="section-heading"><h3>{{ step.step_order }}. {{ step.name }}</h3><el-tag v-if="resultFor(step.step_id)" :type="resultType(resultFor(step.step_id)!.result)">{{ resultLabels[resultFor(step.step_id)!.result] }}</el-tag></div><h4>SOP</h4><p class="text-block">{{ step.sop }}</p><h4>验收标准</h4><p class="text-block">{{ step.acceptance_criteria }}</p><div class="comparison-grid"><div><h4>当时标准图</h4><CheckImages :images="step.standard_images" /></div><div><h4>现场证据（至少 {{ step.min_photo_count }} 张）</h4><CheckImages :images="resultFor(step.step_id)?.images || []" /></div></div><h4>人工备注 / 原因</h4><p class="text-block">{{ resultFor(step.step_id)?.note || '无备注' }}</p><p v-if="resultFor(step.step_id)?.captured_at" class="muted">客户端声明拍摄时间：{{ formatTime(resultFor(step.step_id)?.captured_at) }}（不作为按时证明）</p></div>
      </template>
    </div>
  </el-dialog>
</template>
