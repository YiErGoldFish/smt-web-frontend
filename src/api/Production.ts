import { get, request } from '@/api/request'

/** 线体类型：zdh=自动线，sdx=手动线（见 API接口文档 8.1） */
export type LineType = 'zdh' | 'sdx'

/** 目标值数据结构：表头 + 数据行 */
export interface ProductionTargets {
  line_type: LineType
  headers: string[]
  rows: (string | number)[][]
}

/** GET /production/targets 读取目标值（合并旧 zdhtarget/get + sdxtarget/get），见 8.1 */
export function getProductionTargets(line_type: LineType) {
  return get<ProductionTargets>('/production/targets', { line_type })
}

/** PUT /production/targets 更新目标值，rows 整体替换数据区、至少 1 行（见 8.2） */
export function updateProductionTargets(line_type: LineType, rows: (string | number)[][]) {
  return request<ProductionTargets>({
    url: '/production/targets',
    method: 'PUT',
    params: { line_type },
    data: { rows },
  })
}

/* ------------------------------------------------------------------ */
/* 生产看板（四张产量表：ICT / BMW / FT / GM）                          */
/* ------------------------------------------------------------------ */

export type ShiftKey = 'all' | 'day' | 'night'
export type GroupKey = 'area' | 'line' | 'process' | 'station' | 'model' | 'jig'

/** 维度汇总行：图表与表格共用同一份数据 */
export interface AggRow {
  key: string
  total: number
  ok: number
  ng: number
  rate: number
  prevRate: number | null
  targetRate: number
  fpRate: number | null
}

export interface KpiData {
  total: number
  ok: number
  rate: number
  ng: number
  fpRate: number | null
  prevTotal: number
  prevRate: number
  prevNg: number
  prevFpRate: number | null
  targetRate: number
  stationCount: number
  belowTarget: number
  prevBelowTarget: number
  stationMetRate: number
}

export interface TrendData {
  dates: string[]
  day: (number | null)[]
  night: (number | null)[]
  target: number
}

export interface DashboardData {
  dataDate: string
  updatedAt: string
  scopeLabel: string
  groupLabels: Record<GroupKey, string>
  kpi: KpiData
  trend: TrendData
  areas: AggRow[]
  pivots: Record<GroupKey, AggRow[]>
  hasData: boolean
}

export interface FilterLine {
  line: string
  area: string
  processes: string[]
}

export interface ProductionFilters {
  today: string
  areas: string[]
  lines: FilterLine[]
  processes: string[]
  stations: string[]
  models: string[]
  jigs: string[]
}

export interface DashboardQuery {
  date: string
  shift: ShiftKey
  area: string
  line: string
  process: string
  days?: number
}

/** GET /production/filters 筛选字典（最近 30 天真实数据） */
export function getProductionFilters() {
  return get<ProductionFilters>('/production/filters')
}

/** GET /production/dashboard 看板整包：KPI + 趋势 + 六个维度汇总 */
export function getProductionDashboard(query: DashboardQuery) {
  return get<DashboardData>('/production/dashboard', {
    date: query.date,
    shift: query.shift,
    area: query.area,
    line: query.line,
    process: query.process,
    days: query.days ?? 14,
  })
}