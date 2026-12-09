import type {
  AccountApplyRequest,
  ChangePasswordByAccountRequest,
  ChangePasswordRequest,
  CreateUserRequest,
  CurrentUser,
  GrantUserItem,
  GrantUserPage,
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  RecordSummaryResponse,
  RefreshResponse,
  UpdateUserGrantsRequest,
  UpdateUserStatusRequest,
} from '@/types/user'
import { del, get, patch, post, put, request } from '@/api/request'

/**
 * auth 端点需要 withCredentials: true，以便浏览器自动携带 HttpOnly 的 refresh_token Cookie
 * 注意：后端 CORS 必须配置具体 origin（不能是 *），否则浏览器会拒绝携带凭证的请求
 */
const authConfig = { withCredentials: true } as const

/** POST /auth/login 登录（见 API接口文档 2.1） */
export function loginInSystem(params: LoginRequest) {
  return request<LoginResponse>({
    url: '/auth/login',
    method: 'POST',
    data: params,
    ...authConfig,
  })
}

/** POST /auth/refresh 用 HttpOnly Cookie 中的 refresh_token 换取新 access token（见 2.2） */
export function loginRefresh() {
  // 后端 /auth/refresh 只回 token，没有 user，别按 LoginResponse 声明
  return request<RefreshResponse>({
    url: '/auth/refresh',
    method: 'POST',
    ...authConfig,
  })
}

/** POST /auth/logout 登出，服务端撤销 refresh_token 并清除 Cookie（见 2.3） */
export function loginOutSystem() {
  return request<LogoutResponse>({
    url: '/auth/logout',
    method: 'POST',
    ...authConfig,
  })
}

/** POST /auth/change-password 登录页免登录改密，工号 + 原密码校验（见 2.4） */
export function changePasswordByAccount(params: ChangePasswordByAccountRequest) {
  return request<null>({
    url: '/auth/change-password',
    method: 'POST',
    data: params,
    ...authConfig,
  })
}

/** POST /auth/account-apply 登录页账号申请，提交后通知所有管理员（见 2.5） */
export function applyAccount(params: AccountApplyRequest) {
  return request<null>({
    url: '/auth/account-apply',
    method: 'POST',
    data: params,
    ...authConfig,
  })
}

/** GET /users/me 当前登录用户信息（见 3.1） */
export function getCurrentUser() {
  return get<CurrentUser>('/users/me')
}

/** DELETE /users/{userId}/tokens 撤销用户全部令牌，仅管理员（见 3.2） */
export function revokeUserTokens(userId: string) {
  return del<null>(`/users/${userId}/tokens`)
}

/** PUT /users/me/password 修改自己的密码，成功后服务端会作废本机刷新令牌 */
export function changeOwnPassword(params: ChangePasswordRequest) {
  return put<null>('/users/me/password', params)
}

/** GET /users 用户权限列表，仅管理员（见 3.3） */
export function getGrantUsers(params: {
  page_number?: number
  page_size?: number
  keyword?: string
  section?: string
}) {
  return get<GrantUserPage>('/users', params)
}

/** POST /api/v1/users 创建普通账户，仅管理员；初始密码即工号（见 3.5） */
export function createUser(params: CreateUserRequest) {
  return post<GrantUserItem>('/users', params)
}

/** PATCH /users/{userId}/grants 修改指定用户的模块档位，仅管理员（见 3.4） */
export function updateUserGrants(userId: string, params: UpdateUserGrantsRequest) {
  return patch<null>(`/users/${encodeURIComponent(userId)}/grants`, params)
}

/** GET /users/{userId}/record-summary 这个人在系统里留下的记录规模，仅管理员且只读（见 3.7） */
export function getUserRecordSummary(userId: string) {
  // 后端要按工号扫十几张表数条数，生产库上会超实例默认的 5 秒
  return request<RecordSummaryResponse>({
    url: `/users/${encodeURIComponent(userId)}/record-summary`,
    method: 'GET',
    timeout: 30000,
  })
}

/**
 * PATCH /users/{userId}/status 停用或启用账户，仅管理员（见 3.8）
 * 停用只是让对方进不来，历史记录一律保留；状态复用在 USERGRANT 列上。
 */
export function updateUserStatus(userId: string, params: UpdateUserStatusRequest) {
  // 响应同样带回记录清单，耗时同上
  return request<RecordSummaryResponse>({
    url: `/users/${encodeURIComponent(userId)}/status`,
    method: 'PATCH',
    data: params,
    timeout: 30000,
  })
}
