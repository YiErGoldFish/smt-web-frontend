import { createRouter, createWebHistory } from 'vue-router'
import { useUserInformationStore } from '@/stores/UserInformation'
import { useMessageStore } from '@/stores/message'
import { loginRefresh } from '@/api/User'
import { getCurrentUser } from '@/api/User'
import { notifyPermissionDenied } from '@/api/request'
import type { ModuleCode } from '@/constants/permissions'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: () => import('@/views/Login.vue'),
    },
    {
      path: '/home',
      name: 'home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/user',
      name: 'user',
      component: () => import('@/views/User.vue'),
    },
    {
      // 权限分配：路由本身不做鉴权（beforeEach 没有 meta 级校验），
      // 由页面按 store.grant 隐藏内容 + 后端 require_admin 403 兜底
      path: '/user/grant',
      name: 'user-grant',
      component: () => import('@/views/UserGrant.vue'),
    },
    {
      path: '/help',
      name: 'help',
      component: () => import('@/views/Help.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/About.vue'),
    },
    {
      path: '/messages',
      name: 'messages',
      component: () => import('@/views/Messages.vue'),
    },
    {
      path: '/404',
      name: '404',
      component: () => import('@/views/404.vue'),
    },
    {
      path: '/line',
      name: 'line',
      component: () => import('@/layouts/LineLayout.vue'),
      props: { system: '生产线管理功能系统' },
      children: [
        {
          path: 'product',
          name: 'product',
          component: () => import('@/views/Line/Product.vue'),
          meta: { module: 'production' },
        },
        {
          path: 'inquire',
          name: 'inquire',
          component: () => import('@/views/Line/Inquire.vue'),
          meta: { module: 'inquire' },
        },
        {
          path: 'sample',
          name: 'sample',
          component: () => import('@/views/Line/Sample.vue'),
          meta: { module: 'sample' },
        },
        {
          path: 'ict',
          name: 'ict',
          component: () => import('@/views/Line/ICT.vue'),
          meta: { module: 'ict' },
        },
        {
          path: 'check',
          name: 'check',
          component: () => import('@/views/Line/Check.vue'),
          meta: { module: 'check' },
        },
      ],
    },
    {
      path: '/tower',
      name: 'tower',
      component: () => import('@/layouts/TowerLayout.vue'),
      props: { system: '料塔管理功能系统' },
      children: [
        {
          path: 'knowledge',
          name: 'knowledge',
          component: () => import('@/views/Tower/Knowledge.vue'),
          meta: { module: 'knowledge' },
        },
        {
          path: 'data',
          name: 'data',
          component: () => import('@/views/Tower/OutInPut.vue'),
          meta: { module: 'rack' },
        },
        {
          path: 'glass',
          name: 'glass',
          component: () => import('@/views/Tower/Glass.vue'),
          meta: { module: 'glass' },
        },
        {
          path: 'appstore',
          name: 'appstore',
          component: () => import('@/views/Tower/AppStore.vue'),
          meta: { module: 'appstore' },
        },
      ],
    },
    // AI 智能体系统
    {
      path: '/ai',
      name: 'ai',
      component: () => import('@/layouts/AILayout.vue'),
      props: { system: 'AI智能体系统' },
      children: [
        {
          path: 'office',
          name: 'ai-office',
          component: () => import('@/views/AI/OfficeAgent.vue'),
        },
        {
          path: 'coding',
          name: 'ai-coding',
          component: () => import('@/views/AI/CodingAgent.vue'),
        },
      ],
    },
    // 通用文件预览页面（独立路由，不属于任何模块）
    {
      path: '/file-preview',
      name: 'file-preview',
      component: () => import('@/views/common/FilePreviewPage.vue'),
    },
    // 未匹配路径统一兜底到 404 页面
    {
      path: '/:pathMatch(.*)*',
      redirect: '/404',
    },
  ],
})

// 会话恢复（静默刷新令牌）只尝试一次，避免守卫内重复请求
let restoreAttempted = false

// 已完成消息初始化的 token：退出后换号/重新登录 token 变化，会自动重新初始化；
// 与 restoreAttempted 解耦，避免「刷新过一次令牌」导致之后登录永远不初始化消息
let messageInitToken = ''

async function initMessagesOnce() {
  const token = useUserInformationStore().access_token
  if (messageInitToken === token) return
  messageInitToken = token
  await useMessageStore().initOnLogin()
}

// 全局导航守卫：除登录页与 404 外均需登录态；带 meta.module 的路由还要够档位
router.beforeEach(async (to) => {
  const store = useUserInformationStore()
  if (to.path === '/' || to.name === '404') return true
  // 当前路由要求的模块档位；开启强制拦截且不够 1 档就退回首页
  const module = to.meta.module as ModuleCode | undefined
  const passModule = () => {
    if (!module || store.can(module, 1)) return true
    notifyPermissionDenied()
    return '/home'
  }
  // store.login 为 true 表示已登录（包括从 localStorage 恢复的情况）
  if (store.login) {
    await initMessagesOnce()
    return passModule()
  }
  // 有 token 但用户信息未恢复（如旧版登录只存了 token，没存 user_information）
  // 调一次 getCurrentUser 补齐并写入 localStorage，之后刷新就不再需要调了
  if (store.access_token && !restoreAttempted) {
    restoreAttempted = true
    try {
      const me = await getCurrentUser()
      store.setUserInformation({
        access_token: store.access_token,
        username: me.username,
        user_id: me.user_id,
        section: me.section,
        grant: me.grant,
        permissions: me.permissions,
        permission_enforce: me.permission_enforce,
        login_time: me.login_time,
        token_expire: me.token_expire,
      })
      // 登录成功后初始化消息
      await initMessagesOnce()
      return passModule()
    } catch {
      // token 已失效，走 refresh 流程
      restoreAttempted = false
    }
  }
  // 无登录态但可能有 refresh_token（Cookie），静默尝试恢复会话
  if (!restoreAttempted) {
    restoreAttempted = true
    try {
      const res = await loginRefresh()
      // /auth/refresh 只下发新 token，用户信息必须再问一次 /users/me。
      // 刷新响应里没有 user，不能凭它猜权限：拿不到就按会话恢复失败处理（外层 exit）
      const me = await getCurrentUser()
      store.setUserInformation({
        access_token: res.token,
        username: me.username,
        user_id: me.user_id,
        section: me.section,
        grant: me.grant,
        permissions: me.permissions,
        permission_enforce: me.permission_enforce,
        login_time: me.login_time,
        token_expire: me.token_expire,
      })
      // 登录成功后初始化消息
      await initMessagesOnce()
      return passModule()
    } catch {
      store.exit()
    }
  }
  return '/'
})

export default router
