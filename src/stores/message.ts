import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getUnreadCount } from '@/api/Message'
import { ElNotification } from 'element-plus'
import router from '@/router'

export const useMessageStore = defineStore('message', () => {
  // 未读消息数
  const unreadCount = ref(0)
  // 上次未读数（用于判断增量）
  const lastUnreadCount = ref(0)
  // 轮询定时器
  let pollTimer: ReturnType<typeof setInterval> | null = null
  // 上次弹出通知时间（防抖）
  let lastNotifyTime = 0
  // 防抖间隔（5分钟）
  const NOTIFY_DEBOUNCE = 5 * 60 * 1000

  /** 获取未读数 */
  async function fetchUnreadCount(showNotification = false) {
    try {
      const res = await getUnreadCount()
      const newCount = res.count
      const prevCount = unreadCount.value
      unreadCount.value = newCount

      // 判断是否需要弹出通知
      if (showNotification && newCount > 0 && newCount > lastUnreadCount.value) {
        const now = Date.now()
        if (now - lastNotifyTime > NOTIFY_DEBOUNCE) {
          lastNotifyTime = now
          ElNotification({
            title: '新消息',
            message: `您有 ${newCount} 条未读消息`,
            type: 'info',
            duration: 5000,
            onClick: () => {
              router.push('/messages')
            },
          })
        }
      }

      lastUnreadCount.value = newCount
      return newCount
    } catch (e) {
      console.error('获取未读数失败:', e)
      return 0
    }
  }

  /** 登录时初始化（获取未读数并可能弹出通知） */
  async function initOnLogin() {
    const count = await fetchUnreadCount(false)
    if (count > 0) {
      ElNotification({
        title: '未读消息',
        message: `您有 ${count} 条未读消息`,
        type: 'info',
        duration: 5000,
      })
    }
  }

  /** 启动轮询（120秒） */
  function startPolling() {
    if (pollTimer) return
    pollTimer = setInterval(() => {
      fetchUnreadCount(true)
    }, 120000)
  }

  /** 停止轮询 */
  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer)
      pollTimer = null
    }
  }

  /** 重置（退出登录时调用） */
  function reset() {
    unreadCount.value = 0
    lastUnreadCount.value = 0
    stopPolling()
  }

  return {
    unreadCount,
    fetchUnreadCount,
    initOnLogin,
    startPolling,
    stopPolling,
    reset,
  }
})
