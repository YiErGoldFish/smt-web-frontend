<template>
  <el-tour
    v-model="tour.visible"
    :mask="{ color: 'rgba(0,0,0,0.45)' }"
    :gap="{ radius: 4 }"
    :scroll-into-view-options="{ block: 'center' }"
    close-on-press-escape
    @finish="() => tour.close()"
    @close="() => tour.close()"
  >
    <el-tour-step
      v-for="(step, index) in tour.steps"
      :key="`${tour.activeTourId ?? ''}-${index}`"
      :target="step.target"
      :title="step.title"
      :description="step.description"
      :placement="step.placement ?? 'bottom'"
      :prev-button-props="{ children: '上一步' }"
      :next-button-props="{ children: index === tour.steps.length - 1 ? '完成' : '下一步' }"
    >
      <template #default>
        <div class="tour-step-content">
          <div class="tour-progress">
            <span class="tour-progress-text">{{ index + 1 }} / {{ tour.steps.length }}</span>
            <div class="tour-progress-bar">
              <div class="tour-progress-fill" :style="{ width: `${((index + 1) / tour.steps.length) * 100}%` }"></div>
            </div>
          </div>
        </div>
      </template>
    </el-tour-step>
  </el-tour>

  <!-- 模式选择对话框（首次访问或重播时显示） -->
  <el-dialog
    v-model="tour.showModeDialog"
    title="选择引导模式"
    width="400px"
    :close-on-click-modal="false"
    class="tour-mode-dialog"
  >
    <div class="mode-options">
      <div class="mode-option" :class="{ active: selectedMode === 'full' }" @click="selectedMode = 'full'">
        <div class="mode-icon">
          <i class="fas fa-book-open"></i>
        </div>
        <div class="mode-info">
          <div class="mode-title">完整引导</div>
          <div class="mode-desc">详细介绍每个功能，适合新用户</div>
        </div>
      </div>
      <div class="mode-option" :class="{ active: selectedMode === 'quick' }" @click="selectedMode = 'quick'">
        <div class="mode-icon">
          <i class="fas fa-bolt"></i>
        </div>
        <div class="mode-info">
          <div class="mode-title">快速引导</div>
          <div class="mode-desc">只看核心功能，适合有经验的用户</div>
        </div>
      </div>
      <div class="mode-option" :class="{ active: selectedMode === 'skip' }" @click="selectedMode = 'skip'">
        <div class="mode-icon">
          <i class="fas fa-forward"></i>
        </div>
        <div class="mode-info">
          <div class="mode-title">跳过引导</div>
          <div class="mode-desc">直接进入系统，随时可重播</div>
        </div>
      </div>
    </div>
    <template #footer>
      <el-button @click="confirmMode">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTourStore, type TourMode } from '@/stores/tour'
import { useUserInformationStore } from '@/stores/UserInformation'
import { toursForRoute } from '@/tours/registry'

const route = useRoute()
const tour = useTourStore()
const userStore = useUserInformationStore()

const selectedMode = ref<TourMode>('full')

// 登录状态（登录页/登出后一律不打扰）
const isLoggedIn = computed(() => !!userStore.access_token)

// 模式对话框每次浏览器会话最多弹一次，避免反复打扰
let modeDialogShownInSession = false

/** 首次使用（从未设置过引导模式）时弹出模式选择；未登录不打扰 */
function maybeShowModeDialog() {
  if (!isLoggedIn.value) return
  if (modeDialogShownInSession) return
  try {
    if (localStorage.getItem('tour_mode_v1')) return
  } catch {
    // localStorage 不可用时按未设置处理，仅本次会话内弹一次
  }
  modeDialogShownInSession = true
  tour.showModeDialog = true
}

onMounted(() => {
  maybeShowModeDialog()
})

function confirmMode() {
  tour.setMode(selectedMode.value)
  tour.showModeDialog = false

  // 兜底：若引导此刻已打开（极端时序），先收起再按所选模式处理，
  // 避免 skip 模式下空步骤引导的遮罩卡死整个界面
  if (tour.visible) tour.close(true)

  // 如果不是跳过模式，启动当前页面的引导
  if (selectedMode.value !== 'skip') {
    const tours = toursForRoute(route.name)
    const firstTourId = tours[0]?.id
    if (firstTourId) {
      setTimeout(() => {
        tour.open(firstTourId)
      }, 350)
    }
  }
}

// 监听路由变化，自动启动 tour
watch(
  () => route.name,
  () => {
    // 未登录（登录页/登出后）：不弹任何引导，并清理可能残留的弹窗
    if (!isLoggedIn.value) {
      tour.showModeDialog = false
      if (tour.visible) tour.close(true)
      return
    }
    // 登录后首次检查是否需要弹模式选择（如直接刷新进入内页的场景）
    maybeShowModeDialog()
    // 路由切换时若上一个引导还开着，先收起并记为已看，避免连续弹出
    if (tour.visible) tour.close(true)
    // 延迟 350ms 等待页面渲染完成
    setTimeout(() => {
      // 模式选择对话框还开着时不自动启动引导，等用户选完由 confirmMode 启动，
      // 否则引导会和对话框叠在一起，且选"跳过"后空步骤引导会卡住遮罩
      if (tour.showModeDialog) return
      const tourToStart = tour.resolveAutoStart(route.name, route.query)
      if (tourToStart) {
        tour.open(tourToStart.id)
      }
    }, 350)
  },
  { immediate: true }
)
</script>

<style scoped>
.tour-step-content {
  margin-top: 8px;
}

.tour-progress {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tour-progress-text {
  font-size: 12px;
  color: var(--el-text-color-secondary);
  min-width: 40px;
}

.tour-progress-bar {
  flex: 1;
  height: 4px;
  background: var(--el-border-color-light);
  border-radius: 2px;
  overflow: hidden;
}

.tour-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--primary-color), var(--el-color-success));
  transition: width 0.3s ease;
}

/* 模式选择对话框样式 */
.mode-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mode-option {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.mode-option:hover {
  border-color: var(--primary-color);
  background: var(--el-fill-color-light);
}

.mode-option.active {
  border-color: var(--primary-color);
  background: var(--el-color-primary-light-9);
}

.mode-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-color);
  color: white;
  border-radius: 8px;
  font-size: 20px;
}

.mode-info {
  flex: 1;
}

.mode-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  margin-bottom: 4px;
}

.mode-desc {
  font-size: 13px;
  color: var(--el-text-color-secondary);
}
</style>
