<style lang="css" scoped>
.dash-body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--spacing-4);
}

.mid-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: var(--spacing-4);
}

.panel {
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg, 12px);
  box-shadow: var(--shadow-sm, 0 2px 8px rgba(30, 136, 229, 0.06));
  padding: var(--spacing-4) var(--spacing-5);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  min-width: 0;
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  flex-wrap: wrap;
}

.panel-title {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  display: flex;
  align-items: baseline;
  gap: var(--spacing-2);
}

.panel-sub {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-normal);
  color: var(--gray-500);
}

.controls {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  flex-wrap: wrap;
}

.chart-box {
  width: 100%;
  height: 300px;
  transition: height 0.3s var(--ease-in-out, ease);
}

.area-panel .chart-box {
  height: 300px;
}

.pivot-chart {
  height: 340px;
}

.dash-body.board .kpi-grid {
  gap: var(--spacing-5);
}

.dash-body.board .chart-box {
  height: 29vh;
  min-height: 290px;
}

/* 投屏时整屏显示：趋势 + 维度分析合计占比收敛，避免底部内容被裁切 */
.dash-body.board .pivot-chart {
  height: 25vh;
  min-height: 240px;
}

.dash-body.board .panel-title {
  font-size: var(--font-size-lg);
}

.dash-body.board .controls {
  display: none;
}

.dash-body.board .panel {
  padding: var(--spacing-5) var(--spacing-6);
}

@media (max-width: 1280px) {
  .kpi-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .mid-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

<template>
  <div class="dash-body" :class="{ board }">
    <div class="kpi-grid">
      <KpiCard
        label="产出"
        :value="data.kpi.total.toLocaleString()"
        unit="pcs"
        :delta="data.kpi.total - data.kpi.prevTotal"
        delta-unit="pcs"
        better-when="up"
        :accent="CHART.primary"
        :board="board"
      />
      <KpiCard
        label="综合良率"
        :value="data.kpi.rate.toFixed(2)"
        unit="%"
        :delta="Number((data.kpi.rate - data.kpi.prevRate).toFixed(2))"
        better-when="up"
        :accent="CHART.good"
        :board="board"
      />
      <KpiCard
        label="NG 数量"
        :value="data.kpi.ng.toLocaleString()"
        unit="pcs"
        :delta="data.kpi.ng - data.kpi.prevNg"
        delta-unit="pcs"
        better-when="down"
        :accent="CHART.bad"
        :board="board"
      />
      <KpiCard
        label="直通率"
        :value="data.kpi.fpRate === null ? '—' : data.kpi.fpRate.toFixed(2)"
        :unit="data.kpi.fpRate === null ? '' : '%'"
        :delta="data.kpi.fpRate === null || data.kpi.prevFpRate === null ? null : Number((data.kpi.fpRate - data.kpi.prevFpRate).toFixed(2))"
        better-when="up"
        :compare="data.kpi.fpRate === null ? '仅烧录 / FT 有该口径' : '较昨日同班次'"
        :accent="CHART.day"
        :board="board"
      />
      <KpiCard
        label="未达标工位"
        :value="String(data.kpi.belowTarget)"
        unit="个"
        :delta="data.kpi.belowTarget - data.kpi.prevBelowTarget"
        delta-unit="pcs"
        better-when="down"
        :compare="`共 ${data.kpi.stationCount} 个工位 · 达标率 ${data.kpi.stationMetRate.toFixed(0)}%`"
        :progress="data.kpi.stationMetRate"
        :accent="CHART.warn"
        :board="board"
      />
    </div>

    <div class="mid-grid">
      <section class="panel trend-panel">
        <div class="panel-head">
          <div class="panel-title">
            良率趋势
            <span class="panel-sub">近 14 天 · 目标 {{ data.trend.target.toFixed(2) }}%</span>
          </div>
          <div class="controls">
            <el-tag size="small" effect="plain" round>按开班日统计</el-tag>
          </div>
        </div>
        <div class="chart-box">
          <EChart :option="trendOption" />
        </div>
      </section>

      <section class="panel area-panel">
        <div class="panel-head">
          <div class="panel-title">
            区域良率对比
            <span class="panel-sub">{{ data.scopeLabel }}</span>
          </div>
        </div>
        <div class="chart-box">
          <EChart :option="areaOption" />
        </div>
      </section>
    </div>

    <section class="panel pivot-panel">
      <div class="panel-head">
        <div class="panel-title">
          {{ groupLabel }}维度分析
          <span class="panel-sub">
            {{ data.scopeLabel }} · 共 {{ pivotRows.length }} 项<template
              v-if="view === 'chart' && chartRows.length < pivotRows.length"
            >
              · 图表显示最差 {{ chartRows.length }} 项</template
            >
          </span>
        </div>
        <div class="controls">
          <el-radio-group
            :model-value="groupBy"
            size="small"
            @update:model-value="emitGroup"
          >
            <el-radio-button v-for="item in groups" :key="item.value" :value="item.value">
              {{ item.label }}
            </el-radio-button>
          </el-radio-group>
          <el-radio-group
            :model-value="view"
            size="small"
            @update:model-value="emitView"
          >
            <el-radio-button value="chart">图表</el-radio-button>
            <el-radio-button value="table">表格</el-radio-button>
          </el-radio-group>
        </div>
      </div>

      <div v-if="view === 'chart'">
        <div class="chart-box pivot-chart" :style="board ? undefined : { height: pivotHeight }">
          <EChart :option="pivotOption" />
        </div>
      </div>
      <PivotTable v-else :rows="pivotRows" :group-label="groupLabel" :board="board" />
    </section>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import EChart from './EChart.vue'
import KpiCard from './KpiCard.vue'
import PivotTable from './PivotTable.vue'
import { CHART } from './palette'
import type { AggRow, DashboardData, GroupKey, ShiftKey } from '@/api/Production'
import { GROUP_LABELS } from './model'

const props = withDefaults(
  defineProps<{
    data: DashboardData
    groupBy: GroupKey
    view: 'chart' | 'table'
    shift?: ShiftKey
    board?: boolean
  }>(),
  { shift: 'all', board: false },
)

const emit = defineEmits<{
  (e: 'update:groupBy', value: GroupKey): void
  (e: 'update:view', value: 'chart' | 'table'): void
}>()

const pivotRows = computed(() => props.data.pivots[props.groupBy] ?? [])
const groupLabel = computed(() => props.data.groupLabels[props.groupBy] ?? GROUP_LABELS[props.groupBy])

const groups: { value: GroupKey; label: string }[] = (
  ['area', 'line', 'process', 'station', 'model', 'jig'] as GroupKey[]
).map((value) => ({ value, label: GROUP_LABELS[value] }))

const DAY = CHART.day
const NIGHT = CHART.night
const AXIS = CHART.axis
const SPLIT = CHART.split

function emitGroup(value: string | number | boolean | undefined) {
  emit('update:groupBy', value as GroupKey)
}

function emitView(value: string | number | boolean | undefined) {
  emit('update:view', value as 'chart' | 'table')
}

/** 柱体统一钢蓝，状态只在数值标签上用色，避免大面积暖色压过主色系 */
function toneTextOf(row: AggRow): string {
  const gap = row.rate - row.targetRate
  if (gap >= 0) return CHART.goodText
  if (gap >= -2) return '#9A743F'
  return CHART.badText
}

const barGradient = {
  type: 'linear',
  x: 0,
  y: 0,
  x2: 0,
  y2: 1,
  colorStops: [
    { offset: 0, color: '#8FB2CE' },
    { offset: 1, color: CHART.primary },
  ],
} as const

const barGradientH = {
  type: 'linear',
  x: 0,
  y: 0,
  x2: 1,
  y2: 0,
  colorStops: [
    { offset: 0, color: CHART.primary },
    { offset: 1, color: '#8FB2CE' },
  ],
} as const

const trendOption = computed<EChartsOption>(() => {
  const trend = props.data.trend
  // 良率常年在 97%~99% 之间，固定 88 的下限会把波动压成一条直线
  const values = [...trend.day, ...trend.night].filter((v): v is number => v !== null)
  const floor = values.length ? Math.min(...values, trend.target) : 97
  const min = Math.max(90, Math.floor((floor - 1.5) * 10) / 10)
  const series: Record<string, unknown>[] = []
  if (props.shift !== 'night') {
    series.push({
      name: '白班',
      type: 'line',
      data: trend.day,
      smooth: true,
      symbol: 'circle',
      symbolSize: 5,
      lineStyle: { width: 2.5, color: DAY },
      itemStyle: { color: DAY },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(131, 169, 201, 0.22)' },
            { offset: 1, color: 'rgba(131, 169, 201, 0.01)' },
          ],
        },
      },
    })
  }
  if (props.shift !== 'day') {
    series.push({
      name: '夜班',
      type: 'line',
      data: trend.night,
      smooth: true,
      symbol: 'circle',
      symbolSize: 5,
      lineStyle: { width: 2.5, color: NIGHT, type: 'dashed' },
      itemStyle: { color: NIGHT },
    })
  }

  return {
    grid: { left: 46, right: 18, top: 34, bottom: 26 },
    legend: {
      top: 0,
      right: 0,
      itemWidth: 14,
      itemHeight: 8,
      textStyle: { color: CHART.subText, fontSize: props.board ? 13 : 12 },
      data: props.shift === 'day' ? ['白班'] : props.shift === 'night' ? ['夜班'] : ['白班', '夜班'],
    },
    tooltip: {
      trigger: 'axis',
      valueFormatter: (value) => (typeof value === 'number' ? `${value.toFixed(2)}%` : '—'),
      axisPointer: { lineStyle: { color: 'rgba(30, 136, 229, 0.3)' } },
    },
    xAxis: {
      type: 'category',
      data: trend.dates,
      boundaryGap: false,
      axisLine: { lineStyle: { color: SPLIT } },
      axisTick: { show: false },
      axisLabel: { color: AXIS, fontSize: props.board ? 12 : 11 },
    },
    yAxis: {
      type: 'value',
      min,
      max: 100,
      axisLabel: { color: AXIS, fontSize: props.board ? 12 : 11, formatter: '{value}%' },
      splitLine: { lineStyle: { color: SPLIT, type: 'dashed' } },
    },
    series: [
      ...series,
      {
        name: '目标',
        type: 'line',
        data: [],
        markLine: {
          silent: true,
          symbol: 'none',
          label: {
            formatter: `目标 ${trend.target.toFixed(2)}%`,
            color: '#757575',
            fontSize: 11,
            position: 'insideEndTop',
          },
          lineStyle: { color: 'rgba(117, 117, 117, 0.55)', type: 'dashed', width: 1 },
          data: [{ yAxis: trend.target }],
        },
      },
    ],
  } as EChartsOption
})

const areaOption = computed<EChartsOption>(() => {
  const rows = props.data.areas
  const target = rows.length > 0
    ? rows.reduce((sum, row) => sum + row.targetRate * row.total, 0) /
      Math.max(1, rows.reduce((sum, row) => sum + row.total, 0))
    : 98
  const min = Math.max(0, Math.floor(Math.min(...rows.map((row) => row.rate), target) - 1.5))
  return {
    grid: { left: 46, right: 16, top: 22, bottom: 26 },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: unknown) => {
        const list = params as { dataIndex: number }[]
        const row = rows[list[0]?.dataIndex ?? 0]
        if (!row) return ''
        return [
          `<b>${row.key}</b>`,
          `良率：${row.rate.toFixed(2)}%（目标 ${row.targetRate.toFixed(1)}%）`,
          `产出：${row.total.toLocaleString()} pcs`,
          `NG：${row.ng.toLocaleString()} pcs`,
        ].join('<br/>')
      },
    },
    xAxis: {
      type: 'category',
      data: rows.map((row) => row.key),
      axisLine: { lineStyle: { color: SPLIT } },
      axisTick: { show: false },
      axisLabel: { color: CHART.text, fontSize: props.board ? 13 : 12 },
    },
    yAxis: {
      type: 'value',
      min,
      max: 100,
      axisLabel: { color: AXIS, fontSize: props.board ? 12 : 11, formatter: '{value}%' },
      splitLine: { lineStyle: { color: SPLIT, type: 'dashed' } },
    },
    series: [
      {
        type: 'bar',
        data: rows.map((row) => ({
          value: row.rate,
          itemStyle: { color: barGradient, borderRadius: [6, 6, 0, 0] },
          label: { color: toneTextOf(row) },
        })),
        barWidth: '46%',
        label: {
          show: true,
          position: 'top',
          color: CHART.text,
          fontSize: props.board ? 14 : 12,
          fontWeight: 'bold',
          formatter: '{c}%',
        },
        markLine: {
          silent: true,
          symbol: 'none',
          label: { formatter: '目标', color: '#757575', fontSize: 11, position: 'insideEndTop' },
          lineStyle: { color: 'rgba(117, 117, 117, 0.55)', type: 'dashed' },
          data: [{ yAxis: Number(target.toFixed(2)) }],
        },
      },
    ],
  } as EChartsOption
})

/** 维度项可能很多（如工位 30+），图表只画最差若干项，完整清单看表格 */
const CHART_ROW_LIMIT = 14
const chartRows = computed(() => pivotRows.value.slice(0, CHART_ROW_LIMIT))

const pivotHeight = computed(() => {
  const rows = chartRows.value.length
  return `${Math.min(560, Math.max(280, rows * 32 + 70))}px`
})

const pivotOption = computed<EChartsOption>(() => {
  const rows = chartRows.value
  const target = rows.length > 0
    ? rows.reduce((sum, row) => sum + row.targetRate * row.total, 0) /
      Math.max(1, rows.reduce((sum, row) => sum + row.total, 0))
    : 98
  const min = Math.max(0, Math.floor(Math.min(...rows.map((row) => row.rate), target) - 1.5))
  return {
    grid: { left: 8, right: 66, top: 12, bottom: 24, containLabel: true },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: unknown) => {
        const list = params as { dataIndex: number }[]
        const row = rows[list[0]?.dataIndex ?? 0]
        if (!row) return ''
        const delta = row.prevRate === null ? '—' : `${(row.rate - row.prevRate).toFixed(2)}pt`
        return [
          `<b>${row.key}</b>`,
          `良率：${row.rate.toFixed(2)}%（目标 ${row.targetRate.toFixed(1)}%）`,
          `产出：${row.total.toLocaleString()} / NG：${row.ng.toLocaleString()}`,
          `环比：${delta}`,
        ].join('<br/>')
      },
    },
    xAxis: {
      type: 'value',
      min,
      max: 100,
      axisLabel: { color: AXIS, fontSize: props.board ? 12 : 11, formatter: '{value}%' },
      splitLine: { lineStyle: { color: SPLIT, type: 'dashed' } },
    },
    yAxis: {
      type: 'category',
      inverse: true,
      data: rows.map((row) => row.key),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: CHART.text, fontSize: props.board ? 13 : 12 },
    },
    series: [
      {
        type: 'bar',
        data: rows.map((row) => ({
          value: row.rate,
          itemStyle: { color: barGradientH, borderRadius: [0, 6, 6, 0] },
          label: { color: toneTextOf(row) },
        })),
        barMaxWidth: 18,
        label: {
          show: true,
          position: 'right',
          color: CHART.text,
          fontSize: props.board ? 14 : 12,
          formatter: (params: unknown) => {
            const item = params as { value: number }
            return `${Number(item.value).toFixed(2)}%`
          },
        },
        markLine: {
          silent: true,
          symbol: 'none',
          label: { formatter: '目标', color: '#757575', fontSize: 11 },
          lineStyle: { color: 'rgba(117, 117, 117, 0.55)', type: 'dashed' },
          data: [{ xAxis: Number(target.toFixed(2)) }],
        },
      },
    ],
  } as EChartsOption
})
</script>