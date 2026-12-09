export interface UserInformation {
  id: number
  name: string
  email: string
  email_verified_at: string
  created_at: string
  updated_at: string
}

export interface LoginRequest {
  useraccount: string
  password: string
}

/**
 * 登录响应中的用户信息（见 API接口文档 2.1）
 * 字段名以后端 UserInfo 模型为准：userid / usergrant / usersection，
 * 与 /users/me 的 ProfileResponse（user_id / grant / section）不是同一套命名。
 */
export interface LoginUser {
  userid: string
  username: string
  /** USERGRANT 原始值：管理员为 "admin"，历史遗留值可能是 "ICT"、"PE" 等 */
  usergrant: string
  /** 课别 */
  usersection: string
}

/** 功能权限（见 API接口文档 3.1 / 3.9）：各模块有效档位，0 表示不可访问 */
export interface UserPermissions {
  production: number
  inquire: number
  sample: number
  ict: number
  check: number
  rack: number
  glass: number
  knowledge: number
  appstore: number
}

/** GET /users/me 返回的当前登录用户信息（见 API接口文档 3.1） */
export interface CurrentUser {
  /** 用户工号 */
  user_id: string
  /** 姓名 */
  username: string
  /** 课别 */
  section: string
  /** 角色：admin 为管理员，user 为普通用户 */
  grant: string
  /** 功能权限 */
  permissions: UserPermissions
  /** 后端是否已开启强制拦截（PERMISSION_ENFORCE=on） */
  permission_enforce: boolean
  /** 本次登录时间 */
  login_time: string
  /** Access Token 过期时间 */
  token_expire: string
}

export interface LoginResponse {
  token: string
  user: LoginUser
}

/** POST /auth/refresh 响应（见 2.2）：只有新令牌，后端不重新下发 user */
export interface RefreshResponse {
  token: string
  refresh_token: string
}

/** PUT /users/me/password 修改自己的密码 */
export interface ChangePasswordRequest {
  old_password: string
  new_password: string
}

/** POST /auth/change-password 登录页免登录改密（见 2.4） */
export interface ChangePasswordByAccountRequest {
  useraccount: string
  old_password: string
  new_password: string
}

/** POST /auth/account-apply 登录页账号申请（见 2.5） */
export interface AccountApplyRequest {
  user_id: string
  username: string
  section?: string
  reason?: string
}

/** 权限分配页的一行（GET /users，见 API接口文档 3.3） */
export interface GrantUserItem {
  user_id: string
  username: string | null
  section: string | null
  /** USERGRANT === "admin" */
  admin: boolean
  /** USERGRANT === "disabled"：已停用，登录与令牌续期都会被拒 */
  disabled: boolean
  /** 以下均为各模块数据库原值，档位上限见 3.9 */
  production: number
  inquire: number
  sample: number
  ict: number
  check: number
  rack: number
  glass: number
  knowledge: number
  appstore: number
}

/** GET /users 分页结果（比 PageResult 多 page_number/page_size） */
export interface GrantUserPage {
  total: number
  page_number: number
  page_size: number
  items: GrantUserItem[]
}

/**
 * PATCH /users/{userId}/grants 的请求体（见 API接口文档 3.4）
 * 全量覆盖 9 个模块；不含 admin：管理员档位只能由程序员在数据库设置。
 * 也不含 ftrecipe：FTRECIPEGRANT 被其他线上软件共用，本系统不读写。
 */
export type UpdateUserGrantsRequest = Pick<
  GrantUserItem,
  | 'production' | 'inquire' | 'sample' | 'ict' | 'check'
  | 'rack' | 'glass' | 'knowledge' | 'appstore'
>

/**
 * POST /api/v1/users 创建普通账户（见 API接口文档 3.5）
 * 初始密码由后端置为工号，前端不传密码；同样创建不出管理员。
 */
export interface CreateUserRequest extends UpdateUserGrantsRequest {
  /** 工号，char(8)，同时作为初始密码 */
  user_id: string
  /** 姓名，留空则后端默认与工号一致 */
  username?: string | null
  /** 科别，nchar(8) */
  section?: string | null
}

/** 登出响应 data 为 null（见 API接口文档 2.3） */
export type LogoutResponse = null

/** 这个人在系统里留下的某类数据条数（见 API接口文档 3.7）。停用不删任何一条 */
export interface RecordSummaryItem {
  key: string
  /** 中文展示名，如「点检记录」 */
  label: string
  count: number
}

/** GET /users/{userId}/record-summary 与 PATCH /users/{userId}/status 的响应（见 3.7 / 3.8） */
export interface RecordSummaryResponse {
  user_id: string
  username: string | null
  section: string | null
  /** 管理员账户不参与页面停用，后端会拒绝 */
  admin: boolean
  disabled: boolean
  items: RecordSummaryItem[]
  total: number
  /** 未失效的登录令牌数，停用后当场作废；不计入 total（它不是留下的业务记录） */
  active_tokens: number
}

/** PATCH /users/{userId}/status 请求体（见 3.8） */
export interface UpdateUserStatusRequest {
  disabled: boolean
}
