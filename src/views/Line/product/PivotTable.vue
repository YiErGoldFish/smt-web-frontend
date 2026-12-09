<style lang="css" scoped>
.pivot-table :deep(.el-table) {
  --el-table-header-bg-color: #f7fafd;
  --el-table-header-text-color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

.pivot-table :deep(.el-table th.el-table__cell) {
  font-weight: var(--font-weight-medium);
}

/* 状态标签随看板色板降饱和，避免 Element Plus 默认亮绿/亮红过于抢眼 */
.pivot-table :deep(.el-tag--success) {
  --el-tag-text-color: #3f8a70;
  --el-tag-bg-color: #edf5f1;
  --el-tag-border-color: #d9eae2;
}

.pivot-table :deep(.el-tag--warning) {
  --el-tag-text-color: #9a743f;
  --el-tag-bg-color: #f8f2e8;
  --el-tag-border-color: #ecdfcb;
}

.pivot-table :deep(.el-tag--danger) {
  --el-tag-text-color: #a85850;
  --el-tag-bg-color: #f8efee;
  --el-tag-border-color: #eed6d3;
}

.pivot-table.board :deep(.el-table) {
  font-size: var(--font-size-base);
}

.rate-cell {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 92px;
}

.rate-number {
  font-weight: var(--font-weight-medium);
}

.rate-bar {
  height: 4px;
  border-radius: 2px;
  background: #edf1f5;
  overflow: hidden;
}

.rate-bar span {
  display: block;
  height: 100%;
  border-radius: 2px;
}

.delta {
  font-weight: var(--font-weight-medium);
}

.delta.good {
  color: #3f8a70;
}

.delta.bad {
  color: #b05f57;
}

.delta.flat {
  color: var(--gray-500);
}

.num {
  font-variant-numeric: tabular-nums;
}

.muted {
  color: var(--gray-500);
}
</style>

<template>
  <div class="pivot-table" :class="{ board }">
    <el-table :data="rows" :size="board ? 'large' : 'default'" :show-summary="rows.length > 0" :summary-method="summary" empty-text="当前筛选条件下暂无数据">
      <el-table-column prop="key" :label="groupLabel" min-width="170" show-overflow-tooltip />
      <el-table-column label="产出" align="right" width="110">
        <template #default="{ row }">
          <span class="num">{{ row.total.toLocaleString() }}</span>
        </template>
      </el-table-column>
      <el-table-column label="OK" align="right" width="100">
        <template #default="{ row }">
          <span class="num">{{ row.ok.toLocaleString() }}</span>
        </template>
      </el-table-column>
      <el-table-column label="NG" align="right" width="90">
        <template #default="{ row }">
          <span class="num" :style="{ color: row.ng > 0 ? 'var(--text-primary)' : 'var(--gray-500)' }">{{ row.ng.toLocaleString() }}</span>
        </template>
      </el-table-column>
      <el-table-column label="良率" min-width="150">
        <template #default="{ row }">
          <div class="rate-cell">
            <span class="rate-number" :style="{ color: rateColor(row) }">{{ row.rate.toFixed(2) }}%</span>
            <div class="rate-bar"><span :style="{ width: `${Math.min(100, row.rate)}%`, background: rateColor(row) }"></span></div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="环比" align="right" width="100">
        <template #default="{ row }">
          <span v-if="row.prevRate === null" class="muted">—</span>
          <span v-else class="delta" :class="deltaClass(row)">
            {{ deltaText(row) }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="目标" align="right" width="90">
        <template #default="{ row }">
          <span class="muted">{{ row.targetRate.toFixed(1) }}%</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" width="100">
        <template #default="{ row }">
          <el-tag :type="statusOf(row).type" effect="light" round size="small">{{ statusOf(row).text }}</el-tag>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script lang="ts" setup>
import type { AggRow } from '@/api/Production'
import { CHART } from './palette'

defineProps<{
  rows: AggRow[]
  groupLabel: string
  board?: boolean
}>()

function statusOf(row: AggRow): { text: string; type: 'success' | 'warning' | 'danger' } {
  if (row.rate >= row.targetRate) return { text: '达标', type: 'success' }
  if (row.rate >= row.targetRate - 2) return { text: '预警', type: 'warning' }
  return { text: '未达标', type: 'danger' }
}

function rateColor(row: AggRow): string {
  const gap = row.rate - row.targetRate
  if (gap >= 0) return CHART.good
  if (gap >= -2) return CHART.warn
  return CHART.bad
}

function deltaOf(row: AggRow): number | null {
  if (row.prevRate === null) return null
  return Number((row.rate - row.prevRate).toFixed(2))
}

function deltaText(row: AggRow): string {
  const delta = deltaOf(row)
  if (delta === null) return '—'
  if (delta === 0) return '持平'
  return `${delta > 0 ? '▲' : '▼'} ${Math.abs(delta).toFixed(2)}pt`
}

function deltaClass(row: AggRow): string {
  const delta = deltaOf(row)
  if (delta === null || delta === 0) return 'flat'
  return delta > 0 ? 'good' : 'bad'
}

function summary({ data }: { data: AggRow[] }): string[] {
  const total = data.reduce((sum, row) => sum + row.total, 0)
  const ok = data.reduce((sum, row) => sum + row.ok, 0)
  const ng = data.reduce((sum, row) => sum + row.ng, 0)
  const target = total > 0
    ? data.reduce((sum, row) => sum + row.targetRate * row.total, 0) / total
    : 0
  const withPrev = data.filter((row) => row.prevRate !== null)
  const prevTotal = withPrev.reduce((sum, row) => sum + row.total, 0)
  const prevRate = prevTotal > 0
    ? withPrev.reduce((sum, row) => sum + (row.prevRate ?? 0) * row.total, 0) / prevTotal
    : null
  const rate = total > 0 ? (ok / total) * 100 : 0
  const delta = prevRate === null ? null : Number((rate - prevRate).toFixed(2))
  return [
    `合计（${data.length} 项）`,
    total.toLocaleString(),
    ok.toLocaleString(),
    ng.toLocaleString(),
    `${rate.toFixed(2)}%`,
    delta === null ? '—' : `${delta > 0 ? '▲' : delta < 0 ? '▼' : ''} ${Math.abs(delta).toFixed(2)}pt`,
    `${target.toFixed(1)}%`,
    '',
  ]
}
</script>