import { useUserInformationStore } from '@/stores/UserInformation'

export interface TourStepDef {
  /** '[data-tour="xxx"]' 形式的选择器；元素不存在时 Element Plus 会将卡片居中显示（容错） */
  target: string
  title: string
  description: string
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end'
  /** 可选条件过滤（如按权限隐藏的按钮相关步骤），在取步骤时求值 */
  when?: () => boolean
  /** 快速模式下是否显示（true=快速模式也显示，false=仅完整模式显示） */
  essential?: boolean
}

export interface TourDef {
  id: string
  /** 触发该 tour 的路由 name（系统级导览覆盖该系统全部子路由） */
  routeNames: string[]
  steps: TourStepDef[]
}

const NAV_HINT = '点击侧栏顶部的按钮可展开/收起菜单文字。'

function hasIctGrant(): boolean {
  // 上传按钮对应 ICT 2 档；灰度期 can() 恒为 true，与页面显示保持一致
  return useUserInformationStore().can('ict', 2)
}

export const tourRegistry: TourDef[] = [
  // ---------- 首页全局导览（精简版） ----------
  {
    id: 'home-welcome',
    routeNames: ['home'],
    steps: [
      {
        target: '[data-tour="home-line-section"]',
        title: '试试生产线管理',
        description: '点击这里进入生产数据、一键查询、点检维护等功能。',
        essential: true,
      },
      {
        target: '[data-tour="home-ai-section"]',
        title: '体验 AI 智能体',
        description: '办公智能体帮你处理 Excel/PPT/Word，编程智能体帮你写代码。',
        essential: true,
      },
      {
        target: '[data-tour="headline-avatar"]',
        title: '点头像查看更多',
        description: '消息中心、帮助中心、个人中心都在这里。',
        essential: true,
      },
    ],
  },

  // ---------- 系统级导览（精简版） ----------
  {
    id: 'line-system',
    routeNames: ['product', 'inquire', 'sample', 'ict', 'check'],
    steps: [
      {
        target: '[data-tour="line-nav-inquire"]',
        title: '试试一键查询',
        description: '按 LOTID、日期等多条件查询并批量下载生产资料。',
        essential: true,
      },
      {
        target: '[data-tour="line-nav-sample"]',
        title: '试试点检维护',
        description: '管理 Sample 点检记录，到期自动变色提醒。',
        essential: true,
      },
      {
        target: '[data-tour="line-nav-ict"]',
        title: '试试 ICT 数据维护',
        description: '查询、导出与上传维护 ICT 程序标准比对文件。',
        when: hasIctGrant,
      },
      {
        target: '[data-tour="headline-help"]',
        title: '随时获取帮助',
        description: '点问号可打开帮助中心，或重播本页的操作引导。',
        essential: true,
      },
    ],
  },
  {
    id: 'tower-system',
    routeNames: ['knowledge', 'data', 'glass', 'appstore'],
    steps: [
      {
        target: '[data-tour="tower-nav-glass"]',
        title: '试试玻璃出入库',
        description: '玻璃登记、出入库申请、审核与报废，支持储位概览。',
        essential: true,
      },
      {
        target: '[data-tour="tower-nav-knowledge"]',
        title: '试试工程知识仓库',
        description: '工程文件上传（大文件自动分片）、在线预览与下载。',
        essential: true,
      },
      {
        target: '[data-tour="tower-nav-appstore"]',
        title: '试试内部应用商店',
        description: '内部软件上传下载、版本历史与检查更新接口。',
        essential: true,
      },
      {
        target: '[data-tour="headline-help"]',
        title: '随时获取帮助',
        description: '点问号可打开帮助中心，或重播本页的操作引导。',
        essential: true,
      },
    ],
  },
  {
    id: 'ai-system',
    routeNames: ['ai-office', 'ai-coding'],
    steps: [
      {
        target: '[data-tour="ai-nav-office"]',
        title: '试试办公智能体',
        description: 'Excel 分析、PPT 大纲、Word 排版等办公场景的 AI 助手。',
        essential: true,
      },
      {
        target: '[data-tour="ai-nav-coding"]',
        title: '试试编程智能体',
        description: '代码审查、Bug 诊断、测试生成，可实际运行 Python 并回传产物文件。',
        essential: true,
      },
      {
        target: '[data-tour="headline-help"]',
        title: '随时获取帮助',
        description: '点问号可打开帮助中心，或重播本页的操作引导。',
        essential: true,
      },
    ],
  },

  // ---------- 页面级导览 ----------
  {
    id: 'page-inquire',
    routeNames: ['inquire'],
    steps: [
      {
        target: '[data-tour="inquire-filters"]',
        title: '查询条件',
        description: '支持批量 LOTID（每行一个）、日期范围、站点与文件类型，条件越全结果越精准。',
      },
      {
        target: '[data-tour="inquire-search"]',
        title: '执行查询',
        description: '点击"查询"开始检索；若筛选项加载失败，标题栏右侧会出现红色"点击重试"。',
      },
      {
        target: '[data-tour="inquire-results"]',
        title: '结果与下载',
        description: '查询后此处显示结果表：可勾选"下载选中项"或"一键全部下载"打包 zip；点击"路径地址"可在线预览（图片/PDF/Word/Excel/PPT/文本），不支持的类型自动转为下载。',
      },
    ],
  },
  {
    id: 'page-sample',
    routeNames: ['sample'],
    steps: [
      {
        target: '[data-tour="sample-toolbar"]',
        title: '检索与筛选',
        description: '按机种 / SN / 站点 / 负责人模糊搜索，支持状态筛选与"最紧急在前"排序。',
      },
      {
        target: '[data-tour="sample-table"]',
        title: '点检记录表',
        description: '已过期红底、即将到期橙底；剩余天数列显示倒计时，"未设置"表示没填有效期，可点维护补填。',
      },
      {
        target: '[data-tour="sample-side-stats"]',
        title: '到期提醒概览',
        description: '这里汇总已过期 / 即将到期 / 提醒条目总数。',
        placement: 'left',
      },
      {
        target: '[data-tour="sample-side-actions"]',
        title: '操作区域',
        description: '登记点检、批量登记（下载模板填好后 Excel 导入）、导出当前视角数据为 Excel、刷新。',
        placement: 'left',
      },
      {
        target: '[data-tour="sample-side-views"]',
        title: '数据视角',
        description: '"到期提醒 / 本课记录 / 全部记录"三种视角，可输入指定课别查询（留空为本课）。',
        placement: 'left',
      },
    ],
  },
  {
    id: 'page-ict',
    routeNames: ['ict'],
    steps: [
      {
        target: '[data-tour="ict-filters"]',
        title: '查询条件',
        description: '机种与站点均为必填，查询该机种 + 站点的 ICT 测试标准比对数据。',
      },
      {
        target: '[data-tour="ict-actions"]',
        title: '查询与导出',
        description: '查询结果可导出 Excel；"上传维护"与"删除"仅对拥有 ICT 程序管理权限的人显示。',
      },
      {
        target: '[data-tour="ict-actions"]',
        title: '上传维护（权限）',
        description: '支持 DCL / TXT / Excel 上传；可开启"覆盖模式"先清空该机种+站点旧数据再导入。上传或删除后会自动邮件通知全课人员。',
        when: hasIctGrant,
      },
      {
        target: '[data-tour="ict-results"]',
        title: '操作提示',
        description: '这里常驻三种核心操作的说明；查询后此区域变为结果表，可导出 Excel。',
        placement: 'top',
      },
    ],
  },
  {
    id: 'page-knowledge',
    routeNames: ['knowledge'],
    steps: [
      {
        target: '[data-tour="knowledge-toolbar"]',
        title: '检索与排序',
        description: '按文件名搜索，支持按上传时间 / 名称 / 大小排序。',
      },
      {
        target: '[data-tour="knowledge-list"]',
        title: '文件列表',
        description: '显示大小、分类、上传人与时间。每条可在线预览（弹窗内可"在独立页打开"全屏续看）与下载；超过 500MB 的大文件走流式下载并显示进度。',
      },
      {
        target: '[data-tour="knowledge-side-actions"]',
        title: '上传与创建',
        description: '上传单文件最大 2GB、超过 500MB 自动分片上传，文件分类必填；也可以直接创建 Markdown 知识文档。',
        placement: 'left',
      },
      {
        target: '[data-tour="knowledge-side-views"]',
        title: '知识库视角',
        description: '"全部 / 本课 / 个人"三种视角；个人视角下可编辑、删除自己上传的文件。',
        placement: 'left',
      },
    ],
  },
  {
    id: 'page-glass',
    routeNames: ['glass'],
    steps: [
      {
        target: '[data-tour="glass-toolbar"]',
        title: '检索与排序',
        description: '按条码 / 机种 / 料号 / 储位搜索，可按入库时间或条码排序。',
      },
      {
        target: '[data-tour="glass-table"]',
        title: '玻璃记录',
        description: '状态标签区分待入库 / 在库 / 出库 / 报废 / 审核中等；总览视图下可对"在库"玻璃申请出库、对在库玻璃申请报废。',
      },
      {
        target: '[data-tour="glass-side-actions"]',
        title: '登记与批量登记',
        description: '登记条码 6 位，数量 >1 自动按"条码-序号"派生多条；批量登记可下载 Excel 模板，已存在条码自动跳过；还可查看各储位玻璃分布（储位概览）。',
        placement: 'left',
      },
      {
        target: '[data-tour="glass-side-views"]',
        title: '三种视图',
        description: '玻璃总览详情 / 玻璃审核详情（审核通过或驳回）/ 玻璃报废详情（确认后彻底删除）。',
        placement: 'left',
      },
    ],
  },
  {
    id: 'page-appstore',
    routeNames: ['appstore'],
    steps: [
      {
        target: '[data-tour="appstore-toolbar"]',
        title: '检索与排序',
        description: '按应用名称 / 描述 / 上传人搜索，可按下载量排序。',
      },
      {
        target: '[data-tour="appstore-list"]',
        title: '应用列表',
        description: '显示最新版本徽标、版本数与下载次数；可下载最新版、查看版本迭代历史、复制"检查更新接口"供软件内集成。',
      },
      {
        target: '[data-tour="appstore-side-actions"]',
        title: '上传应用',
        description: '支持 exe / apk / zip / 7z，单文件最大 2GB，上传后成为该应用的第一个版本。',
        placement: 'left',
      },
      {
        target: '[data-tour="appstore-side-views"]',
        title: '全部应用 / 我上传的应用',
        description: '在"我的应用"里可上传新版本（新版本号必须大于当前最新）或删除应用。',
        placement: 'left',
      },
    ],
  },
  {
    id: 'page-ai-office',
    routeNames: ['ai-office'],
    steps: [
      {
        target: '[data-tour="ai-stage"]',
        title: '欢迎来到办公智能体',
        description: '说清目标即可开始：Excel 分析、PPT 大纲、Word 排版，无需复杂指令。',
      },
      {
        target: '[data-tour="ai-composer"]',
        title: '输入区',
        description: 'Enter 发送、Shift+Enter 换行；生成过程中发送按钮会变成"停止生成"。',
        placement: 'top',
      },
      {
        target: '[data-tour="ai-attach"]',
        title: '添加附件',
        description: '每条消息最多 4 个、单个不超过 10MB，支持 Excel / PDF / Word / PPT / 图片 / 代码与文本文件；也可以直接把文件拖进对话区或粘贴截图。',
        placement: 'top',
      },
      {
        target: '[data-tour="ai-history"]',
        title: '对话历史',
        description: '右侧可新建 / 切换 / 删除对话，标题自动取首条消息前 20 字；办公与编程的历史相互独立。',
        placement: 'left',
      },
      {
        target: '[data-tour="ai-hint"]',
        title: '温馨提示',
        description: 'AI 生成的内容可能不准确，请核对后使用；回复过长时会自动续写。',
        placement: 'top',
      },
    ],
  },
  {
    id: 'page-ai-coding',
    routeNames: ['ai-coding'],
    steps: [
      {
        target: '[data-tour="ai-stage"]',
        title: '欢迎来到编程智能体',
        description: '代码审查、Bug 诊断、测试生成、重构建议；需要时我会实际运行 Python，并把产物文件挂在回复下方供你预览下载。',
      },
      {
        target: '[data-tour="ai-composer"]',
        title: '输入区',
        description: 'Enter 发送、Shift+Enter 换行；生成过程中发送按钮会变成"停止生成"。',
        placement: 'top',
      },
      {
        target: '[data-tour="ai-attach"]',
        title: '添加附件',
        description: '每条消息最多 4 个、单个不超过 10MB，支持代码与文本文件、Excel / PDF / Word / PPT / 图片；也可以直接把文件拖进对话区或粘贴截图。',
        placement: 'top',
      },
      {
        target: '[data-tour="ai-history"]',
        title: '对话历史',
        description: '右侧可新建 / 切换 / 删除对话，标题自动取首条消息前 20 字；办公与编程的历史相互独立。',
        placement: 'left',
      },
      {
        target: '[data-tour="ai-hint"]',
        title: '温馨提示',
        description: 'AI 生成的内容可能不准确，请核对后使用；回复过长时会自动续写。',
        placement: 'top',
      },
    ],
  },
  {
    id: 'page-user',
    routeNames: ['user'],
    steps: [
      {
        target: '[data-tour="user-profile"]',
        title: '个人资料',
        description: '查看姓名、所属课别与角色。',
      },
      {
        target: '[data-tour="user-info"]',
        title: '账号信息',
        description: '工号、最近登录时间与登录凭证有效期。',
      },
      {
        target: '[data-tour="user-permissions"]',
        title: '功能权限',
        description: 'ICT 程序管理 / 料塔管理 / FT 配方管理 / 点检维护 / 玻璃出入库五项权限的开通状态；部分功能按钮会按权限显示，缺权限请联系管理员开通。',
      },
    ],
  },
]

/** 命中某路由的全部 tour，页面级（覆盖路由少）优先于系统级 */
export function toursForRoute(name: string | symbol | undefined | null): TourDef[] {
  if (typeof name !== 'string') return []
  return tourRegistry
    .filter((tour) => tour.routeNames.includes(name))
    .sort((a, b) => a.routeNames.length - b.routeNames.length)
}

export function tourById(id: string): TourDef | undefined {
  return tourRegistry.find((tour) => tour.id === id)
}
