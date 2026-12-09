/**
 * 生产看板演示数据（原型阶段）
 * ----------------------------
 * 真实接口就绪前，用确定性伪随机数据把页面结构与交互跑通。
 * 数据模型与后端 /production/summary 的契约保持一致：
 * 原始事实粒度 = 日期 × 班次 × 线别 × 工序 × 机型 × 工位 × 治具。
 * 接口落地后，只需把 buildDashboard 换成请求 + 同样的聚合结果。
 */

export type ShiftKey = 'all' | 'day' | 'night'
export type GroupKey = 'area' | 'line' | 'process' | 'station' | 'model' | 'jig'

export interface FilterState {
  date: string
  shift: ShiftKey
  area: string
  line: string
  process: string
}

export interface LineDef {
  line: string
  area: string
  processes: string[]
}

export interface RawRow {
  date: string
  shift: 'day' | 'night'
  area: string
  line: string
  process: string
  model: string
  station: string
  jig: string
  total: number
  ok: number
  ng: number
  /** 一次通过数；仅烧录(BURN)/FT 有该口径，其余为 null */
  fp: number | null
}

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

export interface TrendData {
  dates: string[]
  day: (number | null)[]
  night: (number | null)[]
  target: number
}

export interface KpiData {
  total: number
  rate: number
  ng: number
  fpRate: number | null
  achieve: number
  prevTotal: number
  prevRate: number
  prevNg: number
  prevFpRate: number | null
  prevAchieve: number
  targetRate: number
}

export interface DashboardData {
  kpi: KpiData
  trend: TrendData
  pivot: AggRow[]
  areas: AggRow[]
  groupLabel: string
  scopeLabel: string
  updatedAt: string
}

export const AREA_LIST = ['GM区', 'BMW区', 'ITI区']

export const LINE_LIST: LineDef[] = [
  { line: 'AZV-AA05', area: 'BMW区', processes: ['ICT', 'BURN', 'FT'] },
  { line: 'AZV-AA07', area: 'BMW区', processes: ['ICT', 'BURN', 'FT'] },
  { line: 'AZV-AA08', area: 'BMW区', processes: ['ICT', 'BURN', 'FT'] },
  { line: 'AZV-AA09', area: 'BMW区', processes: ['ICT', 'BURN', 'FT'] },
  { line: 'AZV-AA10', area: 'BMW区', processes: ['ICT', 'BURN'] },
  { line: 'GM-01', area: 'GM区', processes: ['ICT', 'BURN', 'GM'] },
  { line: 'GM-06', area: 'GM区', processes: ['ICT', 'BURN', 'GM'] },
  { line: 'ITI-01', area: 'ITI区', processes: ['FT'] },
]

export const PROCESS_LIST = ['ICT', 'BURN', 'FT', 'GM']

export const GROUP_LABELS: Record<GroupKey, string> = {
  area: '区域',
  line: '线别',
  process: '工序',
  station: '工位 / 机台',
  model: '机型',
  jig: '治具',
}

/** 工序良率目标（%），后续与 TargetSetting 配置对齐 */
const PROCESS_TARGET: Record<string, number> = {
  ICT: 98.5,
  BURN: 99.0,
  FT: 97.5,
  GM: 98.2,
}

const PROCESS_NG: Record<string, number> = {
  ICT: 0.014,
  BURN: 0.008,
  FT: 0.022,
  GM: 0.016,
}

const PROCESS_FACTOR: Record<string, number> = {
  ICT: 1,
  BURN: 0.98,
  FT: 0.96,
  GM: 0.92,
}

/** 线别日计划产量（pcs） */
const PLAN: Record<string, number> = {
  'AZV-AA05': 9200,
  'AZV-AA07': 8800,
  'AZV-AA08': 9000,
  'AZV-AA09': 8600,
  'AZV-AA10': 7000,
  'GM-01': 6400,
  'GM-06': 6200,
  'ITI-01': 5200,
}

const MODELS: Record<string, string[]> = {
  'AZV-AA05': ['M-2201', 'M-2205'],
  'AZV-AA07': ['M-2201', 'M-2210'],
  'AZV-AA08': ['M-2205', 'M-2210'],
  'AZV-AA09': ['M-2201'],
  'AZV-AA10': ['M-2205'],
  'GM-01': ['GM-3200', 'GM-3201'],
  'GM-06': ['GM-3200'],
  'ITI-01': ['ITI-88'],
}

const JIGS = ['JIG-001', 'JIG-002', 'JIG-003', 'JIG-004', 'JIG-006']

const SHIFT_RATIO: Record<'day' | 'night', number> = { day: 0.56, night: 0.44 }

const pad = (n: number) => String(n).padStart(2, '0')

export function shiftDate(date: string, offset: number): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number]
  const dt = new Date(y, m - 1, d)
  dt.setDate(dt.getDate() + offset)
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`
}

export function todayStr(): string {
  const dt = new Date()
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`
}

/** 演示用"异常日"：默认视图中能稳定看到一次 FT 良率下滑 */
const INCIDENT_DATE = shiftDate(todayStr(), -3)

function hash32(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function rng(seed: string): () => number {
  let a = hash32(seed)
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function stationsFor(line: string, process: string): string[] {
  const tag = line.split('-')[1]
  if (process === 'ICT') {
    return line.startsWith('GM') ? [`GM-CICT0${tag}1C`] : [`AZV-ICT-${tag}A`, `AZV-ICT-${tag}B`]
  }
  if (process === 'BURN') return [`PCBA/${tag}`, `BURN-${tag}-2`]
  if (process === 'FT') return [`FT-${tag}-01`, `FT-${tag}-02`]
  return [`GM-ASM-${tag}`]
}

function ngBias(line: string, process: string, station: string, jig: string, date: string, rnd: () => number) {
  let bias = 0.75 + rnd() * 0.7
  if (jig === 'JIG-004') bias *= 2.1
  if (station.endsWith('-02') && process === 'FT') bias *= 1.15
  if (date === INCIDENT_DATE && line === 'AZV-AA07' && process === 'FT') bias *= 2.4
  return bias
}

function buildRow(
  base: Omit<RawRow, 'total' | 'ok' | 'ng' | 'fp'>,
  total: number,
  ngRate: number,
  retestRate: number,
  hasFp: boolean,
): RawRow {
  const ng = Math.max(0, Math.round(total * ngRate))
  const ok = total - ng
  const fp = hasFp ? Math.max(0, ok - Math.round(total * retestRate)) : null
  return { ...base, total, ok, ng, fp }
}

const cache = new Map<string, RawRow[]>()

function generateDay(date: string): RawRow[] {
  const cached = cache.get(date)
  if (cached) return cached

  const rows: RawRow[] = []
  for (const def of LINE_LIST) {
    const models = MODELS[def.line] ?? ['M-0001']
    for (const process of def.processes) {
      const stations = stationsFor(def.line, process)
      const isFt = process === 'FT'
      const hasFp = process === 'FT' || process === 'BURN'
      for (const shift of ['day', 'night'] as const) {
        for (const model of models) {
          const rnd = rng(`${date}|${def.line}|${process}|${shift}|${model}`)
          const share = 1 / models.length
          const jitter = 0.84 + rnd() * 0.3
          const dayTotal = (PLAN[def.line] ?? 0) * (PROCESS_FACTOR[process] ?? 1) * share * jitter
          const total = Math.round(dayTotal * SHIFT_RATIO[shift])
          const baseNg = (PROCESS_NG[process] ?? 0.5) * (0.7 + rnd() * 0.8)
          const weights = stations.map(() => 0.7 + rnd() * 0.6)
          const weightSum = weights.reduce((a, b) => a + b, 0)

          stations.forEach((station, si) => {
            const stationTotal = Math.round((total * (weights[si] ?? 1)) / weightSum)
            const stationBase: Omit<RawRow, 'total' | 'ok' | 'ng' | 'fp'> = {
              date,
              shift,
              area: def.area,
              line: def.line,
              process,
              model,
              station,
              jig: '',
            }
            if (!isFt) {
              rows.push(
                buildRow(
                  stationBase,
                  stationTotal,
                  baseNg * ngBias(def.line, process, station, '', date, rnd),
                  0.006,
                  hasFp,
                ),
              )
              return
            }
            const jigWeights = JIGS.map(() => 0.6 + rnd() * 0.8)
            const jigSum = jigWeights.reduce((a, b) => a + b, 0)
            JIGS.forEach((jig, ji) => {
              const jigTotal = Math.round((stationTotal * (jigWeights[ji] ?? 1)) / jigSum)
              rows.push(
                buildRow(
                  { ...stationBase, jig },
                  jigTotal,
                  baseNg * ngBias(def.line, process, station, jig, date, rnd),
                  0.01,
                  true,
                ),
              )
            })
          })
        }
      }
    }
  }
  cache.set(date, rows)
  return rows
}

function matches(row: RawRow, f: FilterState, includeShift = true): boolean {
  if (f.area !== 'all' && row.area !== f.area) return false
  if (f.line !== 'all' && row.line !== f.line) return false
  if (f.process !== 'all' && row.process !== f.process) return false
  if (includeShift && f.shift !== 'all' && row.shift !== f.shift) return false
  return true
}

interface Sum {
  total: number
  ok: number
  ng: number
  fp: number
  fpKnown: boolean
  targetWeighted: number
}

function emptySum(): Sum {
  return { total: 0, ok: 0, ng: 0, fp: 0, fpKnown: true, targetWeighted: 0 }
}

function addRow(sum: Sum, row: RawRow) {
  sum.total += row.total
  sum.ok += row.ok
  sum.ng += row.ng
  if (row.fp === null) sum.fpKnown = false
  else sum.fp += row.fp
  sum.targetWeighted += (PROCESS_TARGET[row.process] ?? 98) * row.total
}

const pct = (numerator: number, denominator: number) =>
  denominator > 0 ? Number(((numerator / denominator) * 100).toFixed(2)) : 0

function aggregate(rows: RawRow[], prevRows: RawRow[], keyOf: (row: RawRow) => string): AggRow[] {
  const current = new Map<string, Sum>()
  const previous = new Map<string, Sum>()
  for (const row of rows) {
    const key = keyOf(row)
    if (!current.has(key)) current.set(key, emptySum())
    addRow(current.get(key)!, row)
  }
  for (const row of prevRows) {
    const key = keyOf(row)
    if (!previous.has(key)) previous.set(key, emptySum())
    addRow(previous.get(key)!, row)
  }
  return [...current.entries()]
    .map(([key, sum]) => {
      const prev = previous.get(key)
      return {
        key,
        total: sum.total,
        ok: sum.ok,
        ng: sum.ng,
        rate: pct(sum.ok, sum.total),
        prevRate: prev && prev.total > 0 ? pct(prev.ok, prev.total) : null,
        targetRate: sum.total > 0 ? Number((sum.targetWeighted / sum.total).toFixed(2)) : 98,
        fpRate: sum.fpKnown && sum.total > 0 ? pct(sum.fp, sum.total) : null,
      }
    })
    .sort((a, b) => a.rate - b.rate)
}

function planTotal(f: FilterState): number {
  let plan = 0
  for (const def of LINE_LIST) {
    if (f.area !== 'all' && def.area !== f.area) continue
    if (f.line !== 'all' && def.line !== f.line) continue
    for (const process of def.processes) {
      if (f.process !== 'all' && process !== f.process) continue
      plan += (PLAN[def.line] ?? 0) * (PROCESS_FACTOR[process] ?? 1)
    }
  }
  return plan
}

function shiftPlan(f: FilterState): number {
  if (f.shift === 'all') return planTotal(f)
  return planTotal(f) * SHIFT_RATIO[f.shift]
}

function buildKpi(f: FilterState, todayRows: RawRow[], yesterdayRows: RawRow[]): KpiData {
  const today = emptySum()
  const yesterday = emptySum()
  const todayScoped = todayRows.filter((r) => matches(r, f))
  const yesterdayScoped = yesterdayRows.filter((r) => matches(r, f))
  todayScoped.forEach((r) => addRow(today, r))
  yesterdayScoped.forEach((r) => addRow(yesterday, r))

  // 直通率只有 FT / 烧录有该口径，按这两类工序单独汇总，不受其他工序干扰
  const todayFp = emptySum()
  const yesterdayFp = emptySum()
  todayScoped.filter((r) => r.fp !== null).forEach((r) => addRow(todayFp, r))
  yesterdayScoped.filter((r) => r.fp !== null).forEach((r) => addRow(yesterdayFp, r))

  const plan = shiftPlan(f)
  const prevPlan = shiftPlan(f)
  return {
    total: today.total,
    rate: pct(today.ok, today.total),
    ng: today.ng,
    fpRate: todayFp.total > 0 ? pct(todayFp.fp, todayFp.total) : null,
    achieve: pct(today.total, plan),
    prevTotal: yesterday.total,
    prevRate: pct(yesterday.ok, yesterday.total),
    prevNg: yesterday.ng,
    prevFpRate: yesterdayFp.total > 0 ? pct(yesterdayFp.fp, yesterdayFp.total) : null,
    prevAchieve: pct(yesterday.total, prevPlan),
    targetRate:
      today.total > 0 ? Number((today.targetWeighted / today.total).toFixed(2)) : 98,
  }
}

function buildTrend(f: FilterState): TrendData {
  const dates: string[] = []
  const day: (number | null)[] = []
  const night: (number | null)[] = []
  let targetWeighted = 0
  let targetTotal = 0

  for (let i = 13; i >= 0; i -= 1) {
    const date = shiftDate(f.date, -i)
    dates.push(date.slice(5))
    const rows = generateDay(date).filter((r) => matches(r, f, false))
    for (const shift of ['day', 'night'] as const) {
      const sum = emptySum()
      rows.filter((r) => r.shift === shift).forEach((r) => addRow(sum, r))
      const value = sum.total > 0 ? pct(sum.ok, sum.total) : null
      if (shift === 'day') day.push(value)
      else night.push(value)
      if (value !== null) {
        targetWeighted += sum.targetWeighted
        targetTotal += sum.total
      }
    }
  }

  return {
    dates,
    day,
    night,
    target: targetTotal > 0 ? Number((targetWeighted / targetTotal).toFixed(2)) : 98,
  }
}

function groupKeyFn(groupBy: GroupKey): (row: RawRow) => string {
  switch (groupBy) {
    case 'area':
      return (r) => r.area
    case 'line':
      return (r) => r.line
    case 'process':
      return (r) => r.process
    case 'station':
      return (r) => `${r.line} · ${r.station}`
    case 'model':
      return (r) => r.model
    case 'jig':
      return (r) => r.jig || '无治具'
  }
}

export function buildDashboard(f: FilterState, groupBy: GroupKey): DashboardData {
  const yesterday = shiftDate(f.date, -1)
  const todayRows = generateDay(f.date)
  const yesterdayRows = generateDay(yesterday)
  const keyOf = groupKeyFn(groupBy)

  const scoped = todayRows.filter((r) => matches(r, f))
  const prevScoped = yesterdayRows.filter((r) => matches(r, f))

  const scopeParts: string[] = []
  if (f.area !== 'all') scopeParts.push(f.area)
  if (f.line !== 'all') scopeParts.push(f.line)
  if (f.process !== 'all') scopeParts.push(f.process)
  scopeParts.push(f.shift === 'all' ? '全天' : f.shift === 'day' ? '白班' : '夜班')

  const now = new Date()
  return {
    kpi: buildKpi(f, todayRows, yesterdayRows),
    trend: buildTrend(f),
    pivot: aggregate(scoped, prevScoped, keyOf),
    areas: aggregate(
      todayRows.filter((r) => matches(r, f)),
      yesterdayRows.filter((r) => matches(r, f)),
      (r) => r.area,
    ),
    groupLabel: GROUP_LABELS[groupBy],
    scopeLabel: scopeParts.join(' · '),
    updatedAt: `${pad(now.getHours())}:${pad(now.getMinutes())}`,
  }
}