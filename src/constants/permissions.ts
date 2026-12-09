/**
 * 模块权限矩阵（与后端 app/core/permissions.py 一一对应）
 * 档位：0 不可访问，数字越大能力越强；各模块上限不同。
 * 新增/调整档位时两侧必须同步，否则前端选项与后端 400 校验会打架。
 */
export type ModuleCode =
  | 'production'
  | 'inquire'
  | 'sample'
  | 'ict'
  | 'check'
  | 'rack'
  | 'glass'
  | 'knowledge'
  | 'appstore'

export interface ModuleDef {
  code: ModuleCode
  /** 页面展示名 */
  name: string
  /** 表格/侧栏用短名 */
  short: string
  /** 数据库列，仅用于文档与排查 */
  column: string
  max: number
  /** 下标即档位 */
  levels: string[]
  /** 后端列值为 NULL 时生效的档位 */
  defaultLevel: number
}

export const MODULES: ModuleDef[] = [
  {
    code: 'production', name: '生产数据管理', short: '生产数据', column: 'PRODUCTIONGRANT', max: 2,
    levels: ['不可访问', '查看卡片与图表', '维护目标值'],
    defaultLevel: 1,
  },
  {
    code: 'inquire', name: '一键查询', short: '一键查询', column: 'INQUIREGRANT', max: 2,
    levels: ['不可访问', '查询与预览附件', '批量下载'],
    defaultLevel: 1,
  },
  {
    code: 'sample', name: '点检维护', short: '点检维护', column: 'SAMPLEGRANT', max: 4,
    levels: ['不可访问', '查看本课记录', '登记、修改、导入', '删除', '跨课别查看'],
    defaultLevel: 0,
  },
  {
    code: 'ict', name: 'ICT 数据维护', short: 'ICT', column: 'ICTADDGRANT', max: 3,
    levels: ['不可访问', '查询与导出', '上传标准', '删除标准'],
    defaultLevel: 0,
  },
  {
    code: 'check', name: '开班点检', short: '开班点检', column: 'CHECKGRANT', max: 3,
    levels: ['不可访问', '只读', '执行点检', '维护配置'],
    defaultLevel: 0,
  },
  {
    code: 'rack', name: '料塔数据管理', short: '料塔数据', column: 'RACKGRANT', max: 2,
    levels: ['不可访问', '只读', '维护数据'],
    defaultLevel: 0,
  },
  {
    code: 'glass', name: '玻璃出入库', short: '玻璃', column: 'GLASSGRANT', max: 4,
    levels: ['不可访问', '查看', '登记与流转', '审核与报废', '删除记录'],
    defaultLevel: 0,
  },
  {
    code: 'knowledge', name: '工程知识仓库', short: '知识库', column: 'KNOWLEDGEGRANT', max: 3,
    levels: ['不可访问', '查看与下载', '上传文件', '删除他人文件'],
    defaultLevel: 1,
  },
  {
    code: 'appstore', name: '内部应用商店', short: '应用商店', column: 'APPSTOREGRANT', max: 3,
    levels: ['不可访问', '查看与下载', '上传与发版', '删除他人应用'],
    defaultLevel: 1,
  },
]

export const MODULE_BY_CODE: Record<ModuleCode, ModuleDef> = Object.fromEntries(
  MODULES.map((m) => [m.code, m]),
) as Record<ModuleCode, ModuleDef>

export type PermissionMap = Record<ModuleCode, number>

/** 新建空权限表时用的全 0 副本（不要直接改这个常量） */
export function zeroPermissions(): PermissionMap {
  return MODULES.reduce((acc, m) => {
    acc[m.code] = 0
    return acc
  }, {} as PermissionMap)
}

/** 新建账户时的默认档位，与后端 default_level 一致 */
export function defaultPermissions(): PermissionMap {
  return MODULES.reduce((acc, m) => {
    acc[m.code] = m.defaultLevel
    return acc
  }, {} as PermissionMap)
}

/** 把后端下发的 permissions 补齐成完整对象，顺便夹到 [0, 上限] */
export function normalizePermissions(raw?: Partial<Record<ModuleCode, number>> | null): PermissionMap {
  const result = zeroPermissions()
  for (const m of MODULES) {
    const value = raw?.[m.code]
    if (typeof value === 'number' && Number.isFinite(value)) {
      result[m.code] = Math.max(0, Math.min(Math.trunc(value), m.max))
    }
  }
  return result
}

/** 档位中文文案，越界时退化成 "N 档" */
export function levelLabel(code: ModuleCode, level: number): string {
  const def = MODULE_BY_CODE[code]
  return def?.levels[level] ?? `${level} 档`
}

/** 权限不足时的统一提示文案（说明缺哪个模块、哪一档） */
export function permissionHint(code: ModuleCode, level = 1): string {
  const def = MODULE_BY_CODE[code]
  if (!def) return '权限不足，请联系管理员开通权限'
  return `需要「${def.name}」的「${levelLabel(code, level)}」权限，请联系管理员开通`
}
