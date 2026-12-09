<style lang="css" scoped>
.production-page {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  padding: var(--spacing-4) var(--spacing-5) var(--spacing-6);
  box-sizing: border-box;
  min-height: 100%;
}

.page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--spacing-4);
  flex-wrap: wrap;
}

.page-title {
  margin: 0;
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  letter-spacing: 0.5px;
}

.page-sub {
  margin: var(--spacing-2) 0 0;
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.head-actions {
  display: flex;
  gap: var(--spacing-2);
}

.filter-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: var(--spacing-5);
  flex-wrap: wrap;
  padding: var(--spacing-3) var(--spacing-5);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(6px);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg, 12px);
  box-shadow: var(--shadow-sm, 0 2px 8px rgba(30, 136, 229, 0.06));
}

.filter-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.filter-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  white-space: nowrap;
}

.filter-spacer {
  flex: 1;
}

.filter-tip {
  font-size: var(--font-size-xs);
  color: var(--gray-500);
}

.state-panel {
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg, 12px);
  padding: var(--spacing-6);
}

.board-overlay {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  padding: var(--spacing-5) var(--spacing-6) var(--spacing-4);
  background: linear-gradient(180deg, #eef4fb 0%, #f7f9fc 40%, #eef4fb 100%);
  overflow: auto;
}

.board-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.board-title {
  font-size: 26px;
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  letter-spacing: 1px;
}

.board-title span {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  color: var(--text-secondary);
  margin-left: var(--spacing-2);
}

.board-foot {
  margin-top: auto;
  padding-top: var(--spacing-2);
  text-align: center;
  font-size: var(--font-size-xs);
  color: var(--gray-500);
}

@media (max-width: 1280px) {
  .filter-tip {
    display: none;
  }
}
</style>

<template>
  <div class="production-page">
    <header class="page-head">
      <div>
        <h2 class="page-title">生产数据看板</h2>
        <p class="page-sub">
          <span>数据更新 {{ data?.updatedAt ?? '—' }}</span>
          <el-divider direction="vertical" />
          <span>{{ shiftText }} · {{ data?.scopeLabel ?? '—' }}</span>
          <el-tag v-if="data" size="small" type="info" effect="plain" round>四表实时汇总</el-tag>
        </p>
      </div>
      <div class="head-actions">
        <el-button :icon="Download" :disabled="!data" @click="exportExcel">导出 Excel</el-button>
        <el-button :icon="Refresh" :loading="loading" @click="refresh">刷新</el-button>
        <el-button type="primary" :icon="FullScreen" :disabled="!data || !data.hasData" @click="enterBoard">
          投屏模式
        </el-button>
      </div>
    </header>

    <section class="filter-bar">
      <div class="filter-item">
        <span class="filter-label">日期</span>
        <el-date-picker
          v-model="filter.date"
          type="date"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          :clearable="false"
          style="width: 150px"
        />
      </div>
      <div class="filter-item">
        <span class="filter-label">班次</span>
        <el-radio-group v-model="filter.shift">
          <el-radio-button value="all">全天</el-radio-button>
          <el-radio-button value="day">白班</el-radio-button>
          <el-radio-button value="night">夜班</el-radio-button>
        </el-radio-group>
      </div>
      <div class="filter-item">
        <span class="filter-label">区域</span>
        <el-select v-model="filter.area" style="width: 132px">
          <el-option label="全部区域" value="all" />
          <el-option v-for="area in filters.areas" :key="area" :label="area" :value="area" />
        </el-select>
      </div>
      <div class="filter-item">
        <span class="filter-label">线别</span>
        <el-select v-model="filter.line" style="width: 150px">
          <el-option label="全部线别" value="all" />
          <el-option v-for="item in lineOptions" :key="item.line" :label="item.line" :value="item.line" />
        </el-select>
      </div>
      <div class="filter-item">
        <span class="filter-label">工序</span>
        <el-select v-model="filter.process" style="width: 132px">
          <el-option label="全部工序" value="all" />
          <el-option v-for="item in processOptions" :key="item" :label="item" :value="item" />
        </el-select>
      </div>
      <div class="filter-spacer"></div>
      <span class="filter-tip">夜班 20:00 – 次日 08:00，按开班日归属</span>
    </section>

    <div v-loading="loading && !!data" class="page-content">
      <el-skeleton v-if="loading && !data" :rows="8" animated class="state-panel" />

      <el-alert
        v-else-if="loadError"
        :title="loadError"
        type="error"
        show-icon
        :closable="false"
        description="请确认后端服务与 SQL Server 连接正常；数据表由设备端按日汇总写入。"
      />

      <el-empty
        v-else-if="data && !data.hasData"
        description="所选日期与筛选范围内暂无产量数据"
        class="state-panel"
      >
        <template #description>
          <p>所选日期与筛选范围内暂无产量数据</p>
          <p class="empty-tip">设备端完成当班汇总后会自动出现；也可切换到最近有数据的日期查看。</p>
        </template>
      </el-empty>

      <DashboardBody
        v-else-if="data"
        v-model:group-by="groupBy"
        v-model:view="view"
        :data="data"
        :shift="filter.shift"
      />
    </div>

    <Teleport to="body">
      <div v-if="board" class="board-overlay">
        <header class="board-head">
          <div class="board-title">
            生产数据看板
            <span>{{ filter.date }} · {{ shiftText }} · {{ data?.scopeLabel ?? '' }}</span>
          </div>
          <el-button circle :icon="Close" title="退出投屏" @click="exitBoard" />
        </header>
        <DashboardBody
          v-if="data"
          :data="data"
          :group-by="boardGroup"
          view="chart"
          :shift="filter.shift"
          board
        />
        <footer class="board-foot">
          数据更新 {{ data?.updatedAt ?? '—' }} · 每 20 秒自动切换分析维度 · 每分钟自动刷新
        </footer>
      </div>
    </Teleport>
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Close, Download, FullScreen, Refresh } from '@element-plus/icons-vue'
import * as XLSX from 'xlsx'
import DashboardBody from './product/DashboardBody.vue'
import { getProductionDashboard, getProductionFilters } from '@/api/Production'
import type { DashboardData, GroupKey, ProductionFilters } from '@/api/Production'
import { todayStr } from './product/model'

const filter = ref({
  date: todayStr(),
  shift: 'all' as 'all' | 'day' | 'night',
  area: 'all',
  line: 'all',
  process: 'all',
})

const filters = ref<ProductionFilters>({
  today: todayStr(),
  areas: [],
  lines: [],
  processes: [],
  stations: [],
  models: [],
  jigs: [],
})

const data = ref<DashboardData | null>(null)
const loading = ref(false)
const loadError = ref('')

const groupBy = ref<GroupKey>('area')
const view = ref<'chart' | 'table'>('chart')

const shiftText = computed(() => {
  if (filter.value.shift === 'day') return '白班'
  if (filter.value.shift === 'night') return '夜班'
  return '全天'
})

const lineOptions = computed(() =>
  filters.value.lines.filter((item) => filter.value.area === 'all' || item.area === filter.value.area),
)

const processOptions = computed(() => {
  const lines = lineOptions.value.filter(
    (item) => filter.value.line === 'all' || item.line === filter.value.line,
  )
  return [...new Set(lines.flatMap((item) => item.processes))]
})

let requestId = 0

function friendlyError(err: unknown): string {
  const message = err instanceof Error ? err.message.trim() : ''
  if (!message) return '数据加载失败'
  if (/Network Error|timeout|ECONN|status code 5\d\d/i.test(message)) {
    return '无法连接后端服务，请检查服务是否启动、网络与 SQL Server 连接是否正常'
  }
  return message
}

async function loadFilters() {
  try {
    const res = await getProductionFilters()
    filters.value = res
    if (!filter.value.date) filter.value.date = res.today
  } catch (err) {
    console.error('[production] 筛选项加载失败', err)
  }
}

async function loadDashboard() {
  const current = ++requestId
  loading.value = true
  loadError.value = ''
  try {
    const res = await getProductionDashboard({
      date: filter.value.date,
      shift: filter.value.shift,
      area: filter.value.area,
      line: filter.value.line,
      process: filter.value.process,
      days: 14,
    })
    if (current !== requestId) return
    data.value = res
  } catch (err) {
    if (current !== requestId) return
    data.value = null
    loadError.value = friendlyError(err)
    console.error('[production] 看板数据加载失败', err)
  } finally {
    if (current === requestId) loading.value = false
  }
}

watch(
  () => [filter.value.area, filter.value.line],
  () => {
    if (filter.value.line !== 'all' && !lineOptions.value.some((item) => item.line === filter.value.line)) {
      filter.value.line = 'all'
    }
    if (filter.value.process !== 'all' && !processOptions.value.includes(filter.value.process)) {
      filter.value.process = 'all'
    }
  },
)

watch(
  () => [filter.value.date, filter.value.shift, filter.value.area, filter.value.line, filter.value.process],
  () => loadDashboard(),
)

function refresh() {
  loadDashboard().then(() => {
    if (!loadError.value) ElMessage.success('数据已刷新')
  })
}

onMounted(async () => {
  await loadFilters()
  await loadDashboard()
  refreshTimer = window.setInterval(() => {
    if (!loading.value) loadDashboard()
  }, 60000)
})

// ---------- 导出 Excel ----------
function statusText(rate: number, target: number): string {
  if (rate >= target) return '达标'
  if (rate >= target - 2) return '预警'
  return '未达标'
}

function exportExcel() {
  if (!data.value) return
  const rows = data.value.pivots[groupBy.value] ?? []
  if (rows.length === 0) {
    ElMessage.warning('当前筛选条件下没有可导出的数据')
    return
  }
  const label = data.value.groupLabels[groupBy.value] ?? '维度'
  const header = [label, '产出', 'OK', 'NG', '良率(%)', '环比(pt)', '目标(%)', '状态']
  const body = rows.map((row) => [
    row.key,
    row.total,
    row.ok,
    row.ng,
    row.rate,
    row.prevRate === null ? '' : Number((row.rate - row.prevRate).toFixed(2)),
    row.targetRate,
    statusText(row.rate, row.targetRate),
  ])
  const sheet = XLSX.utils.aoa_to_sheet([header, ...body])
  sheet['!cols'] = [
    { wch: 22 },
    { wch: 10 },
    { wch: 10 },
    { wch: 10 },
    { wch: 10 },
    { wch: 10 },
    { wch: 10 },
    { wch: 10 },
  ]
  const book = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(book, sheet, label)
  XLSX.writeFile(book, `生产数据_${filter.value.date}_${label}.xlsx`)
  ElMessage.success('已导出当前视图')
}

// ---------- 投屏模式 ----------
const board = ref(false)
const boardGroup = ref<GroupKey>('area')
let rotateTimer: number | null = null
let refreshTimer: number | null = null
const rotateKeys: GroupKey[] = ['area', 'line', 'process', 'station']

function startRotate() {
  stopRotate()
  let index = 0
  rotateTimer = window.setInterval(() => {
    index = (index + 1) % rotateKeys.length
    boardGroup.value = rotateKeys[index] ?? 'area'
  }, 20000)
}

function stopRotate() {
  if (rotateTimer !== null) {
    window.clearInterval(rotateTimer)
    rotateTimer = null
  }
}

function enterBoard() {
  board.value = true
  boardGroup.value = groupBy.value
  startRotate()
  document.documentElement.requestFullscreen?.().catch(() => {
    /* 浏览器拒绝全屏时仍以覆盖层展示 */
  })
}

function exitBoard() {
  board.value = false
  stopRotate()
  if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {})
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && board.value) exitBoard()
}

window.addEventListener('keydown', onKeydown)

onBeforeUnmount(() => {
  stopRotate()
  window.removeEventListener('keydown', onKeydown)
  if (refreshTimer !== null) {
    window.clearInterval(refreshTimer)
    refreshTimer = null
  }
})
</script>