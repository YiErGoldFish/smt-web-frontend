export interface ApiResponse<T=any> {
  code: number
  message: string
  data: T
}

/** 分页列表统一结构（见 API接口文档 1.4） */
export interface PageResult<T> {
  total: number
  items: T[]
}

