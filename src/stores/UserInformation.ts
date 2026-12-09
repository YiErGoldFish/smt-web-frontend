import { defineStore } from 'pinia'
import {
  normalizePermissions,
  type ModuleCode,
} from '@/constants/permissions'

// 用户信息持久化 key
const USER_INFO_KEY = 'user_information'

/** setUserInformation 的入参：登录与 /users/me 两条来源字段命名不同，在这里统一 */
export interface UserInformationPayload {
  access_token: string
  username?: string | null
  user_id: string
  section?: string | null
  grant?: string | null
  permissions?: Partial<Record<ModuleCode, number>> | null
  permission_enforce?: boolean
  login_time?: string
  token_expire?: string
}

// 从 localStorage 恢复用户信息（旧版本只存了 5 个 0/1 档位，permissions 缺失时按全 0 恢复）
function restoreUserInfo() {
  try {
    const raw = localStorage.getItem(USER_INFO_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return null
}

const restored = restoreUserInfo()

export const useUserInformationStore = defineStore('userInformation', {
  state: () => ({
    // 页面刷新后从 localStorage 恢复（token + 用户信息）
    access_token: restored?.access_token ?? localStorage.getItem('token') ?? '',
    username: restored?.username ?? '',
    userID: restored?.userID ?? '',
    // 角色标识：admin 为管理员（来自后端 grant 字段）
    grant: restored?.grant ?? '',
    section: restored?.section ?? '',
    // 各模块有效档位（后端 3.1 下发的 permissions）
    permissions: normalizePermissions(restored?.permissions),
    // 后端是否已开启强制拦截；false 时后端仍在灰度放行，前端也按全放行渲染
    permission_enforce: Boolean(restored?.permission_enforce),
    login: restored?.login ?? false,
    // 登录时间与 token 过期时间
    login_time: restored?.login_time ?? '',
    token_expire: restored?.token_expire ?? '',
  }),
  getters: {
    /** 是否管理员（与后端 require_admin 判定一致：grant === "admin"） */
    is_admin: (state) => state.grant === 'admin',
  },
  actions: {
    /**
     * 判断当前用户在某模块是否达到某档位。
     * 灰度期（permission_enforce=false）后端不拦截，前端也不隐藏入口，
     * 否则会出现"入口藏了但接口能调"的割裂；开启拦截后两边口径一致。
     */
    can(code: ModuleCode, level = 1): boolean {
      if (!this.permission_enforce) return true
      if (this.is_admin) return true
      return (this.permissions[code] ?? 0) >= level
    },
    /** 该模块当前档位（管理员仍取库里的真实值，便于页面显示） */
    level(code: ModuleCode): number {
      return this.permissions[code] ?? 0
    },
    setUserInformation(payload: UserInformationPayload) {
      this.access_token = payload.access_token
      this.username = payload.username ?? ''
      this.userID = payload.user_id
      this.section = payload.section ?? ''
      this.grant = payload.grant ?? ''
      this.permissions = normalizePermissions(payload.permissions)
      this.permission_enforce = Boolean(payload.permission_enforce)
      this.login = true
      this.login_time = payload.login_time ?? ''
      this.token_expire = payload.token_expire ?? ''
      this.persist()
    },
    /** 仅刷新 token 时用，避免把用户信息整体重写一遍 */
    setAccessToken(token: string) {
      this.access_token = token
      localStorage.setItem('token', token)
      if (this.login) {
        this.persist()
        return
      }
      // 用户信息尚未恢复时，也要同步 user_information 里的旧 token，否则刷新会被旧值覆盖
      const raw = localStorage.getItem(USER_INFO_KEY)
      if (!raw) return
      try {
        const info = JSON.parse(raw)
        info.access_token = token
        localStorage.setItem(USER_INFO_KEY, JSON.stringify(info))
      } catch { /* 旧数据损坏时交给用户信息恢复流程兜底 */ }
    },
    persist() {
      // 持久化 token + 用户信息，供刷新后恢复
      localStorage.setItem('token', this.access_token)
      localStorage.setItem(USER_INFO_KEY, JSON.stringify({
        access_token: this.access_token,
        username: this.username,
        userID: this.userID,
        grant: this.grant,
        section: this.section,
        permissions: this.permissions,
        permission_enforce: this.permission_enforce,
        login: true,
        login_time: this.login_time,
        token_expire: this.token_expire,
      }))
    },
    exit() {
      this.access_token = ''
      this.username = ''
      this.userID = ''
      this.grant = ''
      this.section = ''
      this.permissions = normalizePermissions(null)
      this.permission_enforce = false
      this.login = false
      this.login_time = ''
      this.token_expire = ''
      localStorage.removeItem('token')
      localStorage.removeItem(USER_INFO_KEY)
    },
  },
})
