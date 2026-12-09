<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Tickets, Refresh, CircleCheck, Warning, Timer, List, Monitor, Document, Calendar } from '@element-plus/icons-vue'
import { checkApi, type Access, type ResourceQuery, type Statistics } from '@/api/Check'
import TasksPanel from '@/components/check/TasksPanel.vue'
import DevicesPanel from '@/components/check/DevicesPanel.vue'
import TemplatesPanel from '@/components/check/TemplatesPanel.vue'
import PlansPanel from '@/components/check/PlansPanel.vue'
import RecordsPanel from '@/components/check/RecordsPanel.vue'
import { dateOffset, errorText, formatTime } from '@/components/check/useCheck'
const views = [
  { name: 'tasks', label: '点检任务', icon: Tickets },
  { name: 'devices', label: '设备台账', icon: Monitor },
  { name: 'templates', label: '点检模板', icon: Document },
  { name: 'plans', label: '点检计划', icon: Calendar },
  { name: 'records', label: '完成记录', icon: List },
] as const
type ViewName = typeof views[number]['name']
const access = ref<Access>(), accessLoading = ref(false), accessError = ref('')
const tab = ref<ViewName>('tasks'), loadedViews = ref<ViewName[]>(['tasks'])
const stats = ref<Statistics>(), statsLoading = ref(false), statsError = ref('')
const activeView = computed(() => views.find(view => view.name === tab.value)!)
const query = ref<ResourceQuery>({ date_from: dateOffset(-1), date_to: dateOffset() })
let statsSequence = 0
function selectView(name: ViewName) {
  if (!loadedViews.value.includes(name)) loadedViews.value.push(name)
  tab.value = name
}
async function initialize() {
  accessLoading.value = true; accessError.value = ''
  try { access.value = await checkApi.access() }
  catch (e) { accessError.value = errorText(e) } finally { accessLoading.value = false }
}
async function loadStats(filter?: ResourceQuery) {
  if (filter) query.value = filter
  const sequence = ++statsSequence; statsLoading.value = true; statsError.value = ''
  try { const value = await checkApi.statistics(query.value); if (sequence === statsSequence) stats.value = value }
  catch (e) { if (sequence === statsSequence) { stats.value = undefined; statsError.value = errorText(e) } }
  finally { if (sequence === statsSequence) statsLoading.value = false }
}
const cards = computed(() => [
  { name: '应检任务', value: stats.value?.expected_count, icon: List, tone: 'primary', note: '不含取消任务' },
  { name: '待完成', value: stats.value?.pending_count, icon: Tickets, tone: 'primary', note: '包含逾期未检' },
  { name: '逾期未检', value: stats.value?.overdue_count, icon: Warning, tone: 'danger', note: '到期仍未完成' },
  { name: '已完成', value: stats.value?.completed_count, icon: CircleCheck, tone: 'success', note: '不代表全部合格' },
  { name: '迟检完成', value: stats.value?.late_count, icon: Timer, tone: 'warning', note: '超过截止后提交' },
  { name: '完成率', value: stats.value?.completion_rate == null ? '—' : `${(stats.value.completion_rate * 100).toFixed(1)}%`, icon: CircleCheck, tone: 'primary', note: '完成 / 应检' },
])
onMounted(initialize)
</script>
<template>
  <div class="check-workspace">
    <el-skeleton v-if="accessLoading" :rows="6" animated />
    <div v-else-if="accessError" class="card-show"><el-alert :title="accessError" type="error" show-icon :closable="false" /><el-button type="primary" plain :icon="Refresh" @click="initialize">重新连接点检服务</el-button></div>
    <el-empty v-else-if="!access?.can_view" description="当前账号没有点检查看权限" />
    <div v-else-if="access" class="check-layout">
      <section class="card-show check-content" aria-labelledby="check-list-title">
        <div class="list-heading">
          <h2 id="check-list-title"><el-icon><component :is="activeView.icon" /></el-icon>{{ activeView.label }}</h2>
          <el-select class="mobile-view-select" :model-value="tab" aria-label="切换数据视图" @change="selectView">
            <el-option v-for="view in views" :key="view.name" :label="view.label" :value="view.name" />
          </el-select>
        </div>
        <TasksPanel v-show="tab === 'tasks'" :access="access" @filter="loadStats" />
        <DevicesPanel v-if="loadedViews.includes('devices')" v-show="tab === 'devices'" :can-manage="access.can_manage" @changed="loadStats()" />
        <TemplatesPanel v-if="loadedViews.includes('templates')" v-show="tab === 'templates'" :can-manage="access.can_manage" />
        <PlansPanel v-if="loadedViews.includes('plans')" v-show="tab === 'plans'" :can-manage="access.can_manage" @changed="loadStats()" />
        <RecordsPanel v-if="loadedViews.includes('records')" v-show="tab === 'records'" />
      </section>
      <aside class="check-sidebar" aria-label="点检辅助栏">
        <section class="sidebar-card view-card" aria-labelledby="check-views-title">
          <h2 id="check-views-title" class="sidebar-title"><el-icon><List /></el-icon>数据视图</h2>
          <nav class="view-menu" aria-label="点检数据视图">
            <button v-for="view in views" :key="view.name" type="button" class="view-button" :class="{ active: tab === view.name }" :aria-pressed="tab === view.name" @click="selectView(view.name)">
              <el-icon><component :is="view.icon" /></el-icon><span>{{ view.label }}</span>
            </button>
          </nav>
        </section>
        <section class="sidebar-card statistics-section" aria-labelledby="check-stats-title">
          <div class="sidebar-title"><h2 id="check-stats-title"><el-icon><CircleCheck /></el-icon>任务概览</h2><el-button :icon="Refresh" link type="primary" :loading="statsLoading" aria-label="刷新统计" @click="loadStats()">刷新</el-button></div>
          <p class="stats-range">{{ query.date_from }} 至 {{ query.date_to }}</p>
          <p class="stats-scope">随任务列表的日期、设备和计划筛选更新，不受任务状态及分页影响。</p>
          <el-alert v-if="statsError" :title="statsError" type="error" :closable="false" show-icon />
          <div v-loading="statsLoading" class="statistics-list">
            <div v-for="card in cards" :key="card.name" class="stat-row" :class="`tone-${card.tone}`" :title="card.note">
              <span class="stat-label"><el-icon><component :is="card.icon" /></el-icon>{{ card.name }}</span>
              <strong>{{ card.value ?? '—' }}</strong>
            </div>
          </div>
          <div v-if="stats" class="stat-summary">
            <span class="success-text">合格 {{ stats.pass_count }}</span><span class="danger-text">不合格 {{ stats.fail_count }}</span><span class="warning-text">无法判断 {{ stats.undetermined_count }}</span><span>已取消 {{ stats.cancelled_count }}</span>
          </div>
          <p v-if="stats" class="watermark">派检确认至<br />{{ formatTime(stats.generation_checked_through) }}</p>
          <el-alert v-if="stats?.generation_delayed" title="应检数据生成中：统计可能尚未完整，不能据此判断无漏检，请稍后刷新。" type="warning" show-icon :closable="false" />
          <p class="future-note">当前使用人工点检结果。AI 辅助判定、复核及邮件通知暂未开放。</p>
        </section>
      </aside>
    </div>
  </div>
</template>

<style>
/* Only the check page and its teleported dialogs use these local namespace styles. */
.check-workspace { width: 100%; height: 100%; min-height: 0; min-width: 0; overflow: auto; padding: var(--spacing-4); display: flex; flex-direction: column; gap: var(--spacing-4); background: linear-gradient(180deg, var(--background-gray), var(--white), var(--background-gray)); color: var(--text-primary); }
.check-workspace > * { flex-shrink: 0; }
.check-workspace .check-layout { display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: var(--spacing-4); flex: 1 1 0; min-height: 0; }
.check-workspace .check-content { overflow: auto; min-height: 0; display: flex; flex-direction: column; }
.check-workspace .check-content > section { min-width: 0; display: flex; flex-direction: column; flex: 1 1 auto; }
.check-workspace .check-sidebar { display: flex; flex-direction: column; gap: var(--spacing-4); min-height: 0; min-width: 0; overflow-y: auto; }
.check-workspace h2, .check-dialog h2 { font-size: var(--font-size-lg); }
.check-workspace h3, .check-dialog h3 { font-size: var(--font-size-base); }
.check-workspace h4, .check-dialog h4 { font-size: var(--font-size-sm); margin: var(--spacing-3) 0 var(--spacing-2); }
.check-workspace .muted, .check-dialog .muted { font-size: var(--font-size-sm); color: var(--text-secondary); }
.check-workspace .section-heading, .check-dialog .section-heading { display: flex; justify-content: space-between; align-items: center; gap: var(--spacing-3); flex-wrap: wrap; margin-bottom: var(--spacing-3); }
.check-workspace .list-heading { display: flex; align-items: center; justify-content: space-between; gap: var(--spacing-3); flex-shrink: 0; margin-bottom: var(--spacing-4); }
.check-workspace .list-heading h2, .check-workspace .sidebar-title, .check-workspace .sidebar-title h2 { display: flex; align-items: center; gap: var(--spacing-2); }
.check-workspace .list-heading .el-icon, .check-workspace .sidebar-title .el-icon { color: var(--primary-color); }
.check-workspace .mobile-view-select { display: none; }
.check-workspace .sidebar-card { flex-shrink: 0; padding: var(--spacing-4); background: var(--white); border: 1px solid var(--border-color); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); }
.check-workspace .sidebar-title { justify-content: space-between; padding-bottom: var(--spacing-3); margin-bottom: var(--spacing-3); border-bottom: 2px solid var(--divider-gray); }
.check-workspace h2.sidebar-title { justify-content: flex-start; }
.check-workspace .sidebar-title, .check-workspace .sidebar-title h2 { font-size: var(--font-size-base); font-weight: var(--font-weight-bold); }
.check-workspace .view-menu { display: flex; flex-direction: column; gap: var(--spacing-1); }
.check-workspace .view-button { display: flex; align-items: center; gap: var(--spacing-3); width: 100%; min-height: 42px; padding: var(--spacing-2) var(--spacing-3); border: 0; border-radius: var(--radius-md); background: transparent; color: var(--text-primary); font: inherit; font-size: var(--font-size-sm); text-align: left; cursor: pointer; transition: background var(--transition-fast) var(--ease-in-out), color var(--transition-fast) var(--ease-in-out); }
.check-workspace .view-button:hover { background: var(--primary-light); color: var(--primary-dark); }
.check-workspace .view-button.active { background: var(--primary-color); color: var(--white); box-shadow: var(--shadow-sm); }
.check-workspace .view-button:focus-visible { outline: 2px solid var(--primary-dark); outline-offset: 2px; }
.check-workspace .stats-range { font-size: var(--font-size-xs); color: var(--text-primary); }
.check-workspace .stats-scope { margin: var(--spacing-2) 0; font-size: var(--font-size-xs); color: var(--text-secondary); line-height: var(--line-height-normal); }
.check-workspace .stat-row { display: flex; align-items: center; justify-content: space-between; gap: var(--spacing-2); padding: var(--spacing-2) 0; border-bottom: 1px solid var(--divider-gray); }
.check-workspace .stat-label { display: flex; align-items: center; gap: var(--spacing-2); font-size: var(--font-size-sm); }
.check-workspace .stat-label .el-icon { color: var(--text-secondary); }
.check-workspace .stat-row strong { font-size: var(--font-size-xl); color: var(--primary-dark); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; text-align: right; }
.check-workspace .tone-danger strong, .check-workspace .danger-text { color: var(--error-color); }
.check-workspace .tone-success strong, .check-workspace .success-text { color: var(--success-color); }
.check-workspace .tone-warning strong, .check-workspace .warning-text { color: var(--warning-color); }
.check-workspace .stat-summary { display: flex; gap: var(--spacing-2) var(--spacing-3); flex-wrap: wrap; padding: var(--spacing-3) 0; font-size: var(--font-size-xs); color: var(--text-secondary); }
.check-workspace .watermark { margin-bottom: var(--spacing-3); font-size: var(--font-size-xs); color: var(--text-secondary); line-height: var(--line-height-relaxed); }
.check-workspace .card-show { width: 100%; background: var(--white); border: 1px solid var(--border-color); border-radius: var(--radius-lg); box-shadow: var(--shadow-md); padding: var(--spacing-5); min-width: 0; }
.check-workspace .toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--spacing-3); padding-bottom: var(--spacing-4); margin-bottom: var(--spacing-3); border-bottom: 1px solid var(--divider-gray); }
.check-workspace .toolbar > .el-input, .check-workspace .toolbar > .el-select, .check-workspace .toolbar > .resource-select { width: 180px; flex: 0 1 180px; }
.check-workspace .toolbar > .search-box { flex: 1 1 240px; max-width: 360px; }
.check-workspace .toolbar .el-date-editor { flex: 0 1 300px; }
.check-workspace .toolbar .el-input__wrapper, .check-workspace .toolbar .el-select__wrapper { border-radius: var(--radius-md); }
.check-workspace .check-table th.el-table__cell { background: var(--background-gray); color: var(--text-secondary); font-weight: var(--font-weight-medium); }
.check-workspace .check-table { min-height: 220px; }
.check-workspace .foot-show, .check-dialog .foot-show { display: flex; justify-content: flex-end; margin-top: var(--spacing-4); padding: var(--spacing-3) 0; overflow-x: auto; }
/* The list card stretches to the viewport, so pinning the footer to its bottom keeps short and full lists ending in the same place. */
.check-workspace .foot-show { flex-shrink: 0; margin-top: auto; padding: var(--spacing-4) 0 0; }
.check-workspace .filter-hint { margin-bottom: var(--spacing-3); }
.check-workspace .future-note { font-size: var(--font-size-xs); color: var(--text-secondary); line-height: var(--line-height-relaxed); padding-top: var(--spacing-3); border-top: 1px solid var(--divider-gray); }
.check-workspace .el-alert, .check-dialog .el-alert { margin-bottom: var(--spacing-3); white-space: pre-line; overflow-wrap: anywhere; }
.check-dialog { min-height: 80px; color: var(--text-primary); }
.check-dialog .step-card { border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: var(--spacing-5); margin: var(--spacing-4) 0; background: var(--white); box-shadow: var(--shadow-sm); }
.check-dialog .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: var(--spacing-4); }
.check-dialog .form-grid .el-date-editor, .check-dialog .form-grid .el-input-number, .check-dialog .form-grid .el-select { width: 100%; }
.check-dialog .text-block { white-space: pre-wrap; overflow-wrap: anywhere; line-height: var(--line-height-relaxed); margin-bottom: var(--spacing-3); }
.check-dialog .dialog-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--spacing-3); margin: var(--spacing-4) 0; }
.check-dialog .dialog-actions > .el-input { flex: 1; min-width: 160px; }
.check-dialog .dialog-actions .el-button + .el-button { margin-left: 0; }
.check-dialog .detail-banner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--spacing-3); background: var(--primary-light); border-radius: var(--radius-lg); padding: var(--spacing-5); margin-bottom: var(--spacing-4); }
.check-dialog .detail-banner p { margin-top: var(--spacing-2); color: var(--text-secondary); }
.check-dialog .detail-banner .el-tag { margin: var(--spacing-1); }
.check-dialog .el-descriptions { margin-bottom: var(--spacing-4); }
.check-dialog .el-descriptions__content { overflow-wrap: anywhere; }
.check-dialog .comparison-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-5); }
.check-dialog .el-form { margin-top: var(--spacing-3); }
@media (max-width: 992px) {
  .check-workspace .check-layout { grid-template-columns: minmax(0, 1fr); flex: 0 0 auto; }
  .check-workspace .check-content, .check-workspace .check-sidebar { overflow: visible; }
  .check-workspace .check-sidebar { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
  .check-workspace .mobile-view-select { display: block; width: 150px; }
}
@media (max-width: 640px) {
  .check-workspace { padding: var(--spacing-2); gap: var(--spacing-3); }
  .check-workspace .card-show, .check-workspace .sidebar-card { padding: var(--spacing-3); }
  .check-workspace .check-sidebar { grid-template-columns: minmax(0, 1fr); }
  .check-workspace .list-heading { flex-wrap: wrap; }
  .check-workspace .toolbar > .el-input, .check-workspace .toolbar > .el-select, .check-workspace .toolbar > .resource-select, .check-workspace .toolbar > .el-date-editor { width: 100%; min-width: 0; flex: 1 1 100%; max-width: none; }
  .check-workspace .foot-show, .check-dialog .foot-show { justify-content: flex-start; }
  .check-dialog .comparison-grid, .check-dialog .form-grid { grid-template-columns: 1fr; }
  .check-dialog .step-card { padding: var(--spacing-3); }
  .check-dialog .dialog-actions > .el-date-editor { width: 100%; min-width: 0; flex-basis: 100%; }
  .check-dialog .el-radio-group { gap: var(--spacing-2); }
  .check-dialog .el-radio { margin-right: var(--spacing-3); }
}
</style>
