/**
 * 应用商店模块类型定义（见 API接口文档第十二节）
 * 内部应用商店：软件上传/下载 + 版本迭代展示 + 客户端检查更新接口
 */

/** 应用记录（列表聚合最新版本信息，见 12.2） */
export interface AppInformation {
    /** 应用主键 ID */
    app_id: number
    /** 应用名称 */
    name: string
    /** 应用描述 */
    description: string
    /** 文件格式（不含点的扩展名：exe/apk/zip/7z） */
    filetype: string
    /** 最新版本号（x.y.z） */
    latest_version: string
    /** 最新版本说明 */
    latest_version_info: string
    /** 最新版本记录 ID */
    latest_version_id: number
    /** 最新版本格式化大小字符串（如 "12.5MB"） */
    size: string
    /** 版本总数 */
    version_count: number
    /** 累计下载次数 */
    download_count: number
    /** 上传人工号 */
    user: string
    /** 上传人姓名 */
    username: string
    /** 课别 */
    section: string
    /** 首次上传时间 */
    upload_time: string
    /** 最新版本上传时间 */
    update_time: string
}

/** 版本记录（版本迭代历史，见 12.5） */
export interface AppVersion {
    version_id: number
    version: string
    version_info: string
    /** 格式化大小字符串 */
    size: string
    download_count: number
    user: string
    username: string
    upload_time: string
}

/** 上传新应用响应（见 12.3） */
export interface AppCreateResult {
    app_id: number
    name: string
    version: string
}

/** 上传新版本响应（见 12.4） */
export interface AppVersionCreateResult {
    app_id: number
    version: string
    size: string
}

/** 检查更新响应（免登录，供客户端软件调用，见 12.7） */
export interface AppLatestInfo {
    app_id: number
    name: string
    latest_version: string
    version_info: string
    size: string
    download_url: string
    upload_time: string
}
