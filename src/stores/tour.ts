import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { tourById, toursForRoute, type TourDef, type TourStepDef } from '@/tours/registry'
import { useUserInformationStore } from '@/stores/UserInformation'

const SEEN_KEY = 'tour_seen_v1'
const MODE_KEY = 'tour_mode_v1'
/** 会话级标记：本次浏览器会话是否已自动弹出过引导（手动重播不受限） */
const SESSION_AUTO_KEY = 'tour_auto_session_v1'

export type TourMode = 'full' | 'quick' | 'skip'

function readSeen(): Record<string, true> {
  try {
    const raw = localStorage.getItem(SEEN_KEY)
    return raw ? (JSON.parse(raw) as Record<string, true>) : {}
  } catch {
    return {}
  }
}

function readMode(): TourMode {
  try {
    const raw = localStorage.getItem(MODE_KEY)
    if (raw === 'full' || raw === 'quick' || raw === 'skip') return raw
    return 'full'
  } catch {
    return 'full'
  }
}

export const useTourStore = defineStore('tour', () => {
  const activeTourId = ref<string | null>(null)
  const visible = ref(false)
  const seen = ref<Record<string, true>>(readSeen())
  const mode = ref<TourMode>(readMode())
  const showModeDialog = ref(false)

  const activeTour = computed<TourDef | null>(() =>
    activeTourId.value ? (tourById(activeTourId.value) ?? null) : null,
  )

  /** 当前 tour 的步骤（根据模式和权限过滤） */
  const steps = computed<TourStepDef[]>(() => {
    const tour = activeTour.value
    if (!tour) return []
    
    let filteredSteps = tour.steps.filter((step) => {
      // 权限过滤
      if (step.when && !step.when()) return false
      return true
    })
    
    // 根据模式过滤
    if (mode.value === 'quick') {
      // 快速模式：只显示 essential 步骤
      filteredSteps = filteredSteps.filter(step => step.essential)
    } else if (mode.value === 'skip') {
      // 跳过模式：不显示引导
      return []
    }
    
    return filteredSteps
  })

  function isSeen(id: string): boolean {
    return !!seen.value[id]
  }

  function markSeen(id?: string): void {
    const target = id ?? activeTourId.value
    if (!target) return
    seen.value = { ...seen.value, [target]: true }
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(seen.value))
    } catch {
      // localStorage 不可用（隐私模式等）时跳过持久化，仅本次会话生效
    }
  }

  function setMode(newMode: TourMode): void {
    mode.value = newMode
    try {
      localStorage.setItem(MODE_KEY, newMode)
    } catch {
      // localStorage 不可用时跳过持久化
    }
  }

  function open(id: string): void {
    if (!tourById(id)) return
    activeTourId.value = id
    // 过滤后一步不剩（如无权限账号或跳过模式）时直接视为已看过
    if (steps.value.length === 0) {
      markSeen(id)
      return
    }
    visible.value = true
  }

  /** 关闭当前 tour；markSeen 控制 close/ESC/中断是否都算"已看过"（策略：只打扰一次） */
  function close(markSeenFlag = true): void {
    visible.value = false
    if (markSeenFlag) markSeen()
  }

  /**
   * 决定进入某路由后是否需要自动启动 tour。
   * 返回应启动的 TourDef；不需要则返回 undefined。
   * - 未登录（如登录页）：绝不自动启动
   * - 带 ?tour=1（从帮助页手动触发）：直接命中，无视已看过和会话限制
   * - 否则取该路由对应的 tour（页面级优先于系统级）中第一个未看过的，
   *   且同一浏览器会话最多自动弹出一次（避免连续逛页面被反复打扰；
   *   想再看可从顶栏问号或帮助页重播）
   */
  function resolveAutoStart(routeName: string | symbol | undefined | null, query: Record<string, unknown>): TourDef | undefined {
    // 未登录不自动启动（登录页、登出后均不打扰）
    if (!useUserInformationStore().access_token) return undefined
    // 跳过模式不自动启动
    if (mode.value === 'skip') return undefined

    const candidates = toursForRoute(routeName)
    if (candidates.length === 0) return undefined
    if (query.tour === '1') return candidates[0]

    // 会话级频率限制：一次会话只自动弹一次
    let sessionLimited = false
    try {
      sessionLimited = !!sessionStorage.getItem(SESSION_AUTO_KEY)
    } catch {
      // sessionStorage 不可用（隐私模式等）时不做会话限制
    }
    if (sessionLimited) return undefined

    const target = candidates.find((tour) => !isSeen(tour.id))
    if (target) {
      try {
        sessionStorage.setItem(SESSION_AUTO_KEY, '1')
      } catch {
        // 忽略持久化失败，本次会话内 store 不再走此分支的可能性由 seen 兜底
      }
    }
    return target
  }

  return {
    activeTourId,
    visible,
    seen,
    mode,
    showModeDialog,
    activeTour,
    steps,
    isSeen,
    markSeen,
    setMode,
    open,
    close,
    resolveAutoStart,
  }
})
