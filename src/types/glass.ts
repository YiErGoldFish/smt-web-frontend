/**
 * 玻璃模块类型定义（见 API接口文档第七节）
 * 数据读写 SQL Server 表 GLASS_STORAGE_DATA，玻璃条码即表主键 ID
 */

/** 玻璃状态码（见 7.0）：0 待入库 / 1 在库 / 2 出库 / 3 报废 / 4 审核中 / 5 过审核 */
export type GlassState = 0 | 1 | 2 | 3 | 4 | 5

/** 玻璃记录（列表/详情/流转响应的单条结构，见 7.2） */
export interface GlassInformation {
    /** 玻璃条码（表主键，6 位） */
    code_id: string
    /** 机种 */
    model: string
    /** 料号ID */
    panel_id: string
    /** 料号描述 */
    panel_describe: string
    /** 储位 */
    storage: string
    /** 状态码 */
    state: GlassState
    /** 状态文本（后端随状态一并返回） */
    state_text: string
    /** 入库时间 */
    in_date: string | null
    /** 出库时间 */
    out_date: string | null
    /** 报废时间 */
    scrap_date: string | null
    /** 操作人工号 */
    user_id: string
    /** 课别 */
    section: string
}

/** 仓库信息（按储位汇总，见 7.6） */
export interface GlassWarehouse {
    storage: string
    total: number
    in_stock: number
}

/** 登记响应（见 7.3，number>1 时派生多条） */
export interface GlassCreateResult {
    code_ids: string[]
    count: number
}

/** Excel 批量导入响应（见 7.7） */
export interface GlassImportResult {
    imported: number
    skipped: number
    skipped_ids: string[]
    /** 跳过的模板说明行数 */
    demo_skipped: number
}

/** 各状态玻璃数量统计（见 7.5，GET /glasses/statistics） */
export interface GlassStatistics {
    /** 全部玻璃总数 */
    total: number
    /** 除报废外总数（对应 type=all 列表） */
    view_all: number
    /** 审核中总数（对应 type=review 列表） */
    view_review: number
    /** 报废总数（对应 type=scrap 列表） */
    view_scrap: number
    /** 按状态逐项汇总 */
    by_state: { state: GlassState; state_text: string; count: number }[]
}
