import type { GroupKey } from '@/api/Production'

export const GROUP_LABELS: Record<GroupKey, string> = {
  area: '区域',
  line: '线别',
  process: '工序',
  station: '工位 / 机台',
  model: '机型',
  jig: '治具',
}

const pad = (n: number) => String(n).padStart(2, '0')

export function shiftDate(date: string, offset: number): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number]
  const dt = new Date(y, m - 1, d)
  dt.setDate(dt.getDate() + offset)
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`
}

export function todayStr(): string {
  const now = new Date()
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}