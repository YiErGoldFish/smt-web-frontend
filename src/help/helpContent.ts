export interface HelpStep {
  title: string
  detail: string
}

export interface HelpFaq {
  q: string
  a: string
  icon?: string
}

export interface HelpModule {
  id: string
  name: string
  /** 模块入口路径；空字符串表示无独立入口（如文件预览，从各功能页触发） */
  path: string
  icon: string
  summary: string
  /** 权限要求一句话说明 */
  permission: string
  /** 建设中的占位页 */
  status?: 'wip'
  /** 对应的页面引导 id，存在时帮助卡显示"开始引导" */
  tourId?: string
  steps: HelpStep[]
  faqs: HelpFaq[]
}

export interface HelpSection {
  key: string
  title: string
  icon: string
  modules: HelpModule[]
}

export const helpSections: HelpSection[] = [
  {
    key: 'line',
    title: '生产线管理功能系统',
    icon: 'fas fa-industry',
    modules: [
      {
        id: 'product',
        name: '生产数据管理',
        path: '/line/product',
        icon: 'fas fa-chart-bar',
        summary: '查看 SMT 生产线上各站点的生产数据，按你想要的顺序查看，帮助你了解生产进度、掌控生产计划。',
        permission: '登录即可',
        status: 'wip',
        steps: [],
        faqs: [],
      },
      {
        id: 'inquire',
        name: '一键查询系统',
        path: '/line/inquire',
        icon: 'fas fa-magnifying-glass',
        summary: '支持按 LOTID、日期范围、站点、文件类型等多维度查询生产资料。查询结果可在线预览文件，支持勾选下载或一键全部打包下载。',
        permission: '登录即可',
        tourId: 'page-inquire',
        steps: [
          { title: '填写查询条件', detail: 'ID 查询支持批量——文本框内每行一个 LOTID；可再叠加日期范围、站点、文件类型，条件越多结果越精准。' },
          { title: '点击"查询"', detail: '结果以表格展示，每页 50~300 条可调。若筛选项加载失败，标题栏右侧会出现红色"点击重试"，点一下即可重新加载。' },
          { title: '在线预览', detail: '点击某行的"路径地址"链接，即可在线预览文件，支持图片 / PDF / Word / Excel / PPT / 文本等格式。' },
          { title: '批量下载', detail: '勾选需要的记录后点"下载选中项"，或直接点"一键全部下载"，系统会自动打包成 zip 供浏览器下载。' },
          { title: '解压使用', detail: '下载完成后解压 zip 即可获取原始文件；打包下载期间请勿关闭页面。' },
        ],
        faqs: [
          { q: '查询无结果怎么办？', a: '请检查：1) LOTID 是否复制带入多余空格或换行；2) 日期范围是否正确；3) 站点 / 文件类型筛选是否限制过严。可先只填 LOTID 查询，确认数据存在后再叠加条件。' },
        ],
      },
      {
        id: 'sample',
        name: '点检维护系统',
        path: '/line/sample',
        icon: 'fas fa-bell',
        summary: '管理 Sample 点检记录，自动计算剩余天数。即将到期和已过期记录会以颜色区分提醒。支持登记新记录、维护更新有效期、导出 Excel 报表。侧边栏可切换"到期提醒 / 本课记录 / 全部记录"三种视图。',
        permission: '查看登录即可；登记 / 维护 / 删除需点检维护权限',
        tourId: 'page-sample',
        steps: [
          { title: '看到期概览', detail: '右侧"到期提醒概览"汇总已过期 / 即将到期 / 提醒条目总数，数字分别为红色 / 橙色 / 蓝色。' },
          { title: '切换数据视图', detail: '右侧"数据视图"可在 到期提醒 / 本课记录 / 全部记录 之间切换；可输入指定课别后回车查询，留空默认为本课。' },
          { title: '检索与排序', detail: '顶部搜索框支持按机种 / SN / 站点 / 负责人模糊搜索，可按状态筛选，并支持"最紧急在前"等排序。' },
          { title: '登记点检', detail: '右侧点"登记点检"逐条登记；记录较多时点"批量登记"，下载 Excel 模板填写后导入。' },
          { title: '维护有效期', detail: '表格中已过期记录红底、即将到期橙底；剩余天数显示"未设置"表示没填有效期，点击行尾扳手按钮补填或更新有效期。' },
          { title: '导出报表', detail: '右侧点"导出数据"，将当前视角的数据导出为 Excel 文件。' },
        ],
        faqs: [
          { q: '剩余天数显示"未设置"是什么意思？', a: '表示这条记录没有填写使用有效期。点击该行操作列的扳手按钮进行维护，补填有效期后即可正常参与到期提醒与邮件通知。' },
          { q: '到期会提醒吗？', a: '会。记录临近到期时表格会以橙色底色提醒，系统也会在到期前自动发送提醒邮件到登记负责人邮箱，请确保联系方式正确。' },
        ],
      },
      {
        id: 'ict',
        name: 'ICT 数据维护',
        path: '/line/ict',
        icon: 'fas fa-file-code',
        summary: '管理 ICT 维护程序的标准比对文件，可快速查找、下载 ICT 程序标准比对文件，也可上传新的文件。上传或删除后会自动邮件通知。',
        permission: '查询 / 导出登录即可；上传维护 / 删除需 ICT 程序管理权限',
        tourId: 'page-ict',
        steps: [
          { title: '查询标准数据', detail: '机种与站点均为必填，输入后点"查询"，浏览该机种 + 站点组合下的 ICT 测试标准比对数据。' },
          { title: '导出 Excel', detail: '查询结果工具栏点"导出"，将当前结果导出为 Excel 文件。' },
          { title: '上传维护（需权限）', detail: '点"上传维护"，支持 DCL / TXT / Excel 文件，按提示填写机种与站点后确认导入。' },
          { title: '覆盖模式（慎用）', detail: '上传时如打开"覆盖模式"，系统会先清空该机种 + 站点的旧数据再导入新数据；不开则追加。替换旧标准时使用。' },
          { title: '删除数据（需权限）', detail: '查询结果工具栏点"删除"会清空该机种 + 站点的全部标准数据，操作前请确认不再需要。' },
          { title: '自动通知', detail: '上传或删除成功后，系统自动发送邮件通知全课 ICT 通知组，无需另行转达。' },
        ],
        faqs: [
          { q: '覆盖模式和普通导入有什么区别？', a: '普通导入是"追加"，旧数据保留；覆盖模式会先清空该机种 + 站点的全部旧数据再导入，适用于整套标准替换。如只是补充个别数据，请使用普通导入。' },
        ],
      },
      {
        id: 'check',
        name: '开班点检记录',
        path: '/line/check',
        icon: 'fas fa-clipboard-check',
        summary: '管理日常开班点检记录信息，查看所有开班点检记录，未来计划引入 AI 智能点检，自动化核验点检结果。',
        permission: '登录即可',
        status: 'wip',
        steps: [],
        faqs: [],
      },
    ],
  },
  {
    key: 'tower',
    title: '料塔与仓储功能系统',
    icon: 'fas fa-warehouse',
    modules: [
      {
        id: 'data',
        name: '料塔数据管理',
        path: '/tower/data',
        icon: 'fas fa-database',
        summary: '实时追踪料塔的出入库等数据，及时掌握料塔的设备状况，确保生产线的正常运转。',
        permission: '登录即可',
        status: 'wip',
        steps: [],
        faqs: [],
      },
      {
        id: 'glass',
        name: '玻璃出入库管理',
        path: '/tower/glass',
        icon: 'fas fa-boxes-stacked',
        summary: '管理玻璃的登记、出入库申请、审核与报废，支持批量登记与储位概览，确保玻璃库存管理正常运转。',
        permission: '查看登录即可；登记 / 出入库 / 审核 / 报废需玻璃出入库权限',
        tourId: 'page-glass',
        steps: [
          { title: '切换视图', detail: '右侧"玻璃状态选择"可切换 玻璃总览详情 / 玻璃审核详情 / 玻璃报废详情 三种视图。' },
          { title: '登记玻璃', detail: '右侧点"登记玻璃"，输入 6 位条码与数量；数量大于 1 时自动按"条码-序号"派生多条，登记后可直接选择待入库或在库。' },
          { title: '批量登记', detail: '点"批量登记"下载 Excel 模板，填写后导入；已存在的条码会自动跳过。' },
          { title: '申请出库 / 报废', detail: '总览视图中，"在库"玻璃行点纸飞机按钮申请出库；符合条件的玻璃点垃圾桶按钮申请报废，申请后进入待审核状态。' },
          { title: '审核', detail: '切换到"玻璃审核详情"视图，对待审核记录点 ✓ 审核通过或 ✕ 驳回。' },
          { title: '报废删除', detail: '切换到"玻璃报废详情"视图，对已过审核的记录点垃圾桶按钮彻底删除。' },
          { title: '储位概览', detail: '右侧点"储位概览"，查看各储位的玻璃分布情况。' },
        ],
        faqs: [
          { q: '为什么我的玻璃记录没有申请出库按钮？', a: '只有"在库"状态的玻璃才能申请出库，已出库 / 待入库 / 审核中的记录没有该按钮；如状态不对，请先联系管理员核对。' },
        ],
      },
      {
        id: 'knowledge',
        name: '工程知识仓库',
        path: '/tower/knowledge',
        icon: 'fas fa-book-open',
        summary: '存放工程知识文件，支持上传、下载、搜索、排序与在线预览。大文件（超过 500MB）自动分片上传、流式下载。侧边栏可切换"全部 / 本课 / 个人"视角。',
        permission: '登录即可（删除仅限本人或管理员）',
        tourId: 'page-knowledge',
        steps: [
          { title: '切换知识库视角', detail: '右侧"知识库选择"可切换 全部 / 本课 / 个人 三种视角；个人视角下可编辑、删除自己上传的文件。' },
          { title: '检索与排序', detail: '顶部搜索框按文件名搜索，可按上传时间 / 文件名 / 大小排序。' },
          { title: '上传文件', detail: '右侧点"上传知识"，文件分类为必填项；单文件最大 2GB，超过 500MB 自动分片上传，上传过程中请勿关闭页面。' },
          { title: '创建知识文档', detail: '右侧点"创建知识"，可直接创建 Markdown 格式的知识文档，无需先在本地编辑。' },
          { title: '在线预览', detail: '列表条目点预览，支持图片 / PDF / Word / Excel / PPT / 文本 / Markdown 等格式；弹窗内可"在独立页打开"全屏查看。' },
          { title: '下载', detail: '普通文件点击即下载；大文件走流式下载并显示实时进度，中断可重试。' },
        ],
        faqs: [
          { q: '知识库上传文件失败', a: '请检查：1) 文件分类是否已填写（必填项）；2) 文件大小是否超过 2GB 上限；3) 文件名是否包含 / \\ : * ? " < | > 等非法字符，且长度不超过 30 字符。大文件（>500MB）会自动分片上传，上传过程中请勿关闭页面。' },
        ],
      },
      {
        id: 'appstore',
        name: '内部应用商店',
        path: '/tower/appstore',
        icon: 'fas fa-bag-shopping',
        summary: '内部应用上传下载平台，展示软件版本迭代信息，并为开发者提供软件内检测更新的接口。',
        permission: '登录即可；版本管理限应用上传者本人',
        tourId: 'page-appstore',
        steps: [
          { title: '检索应用', detail: '顶部搜索框按应用名称 / 描述 / 上传人搜索，可按下载量等排序。' },
          { title: '下载应用', detail: '应用卡片上直接下载最新版本，卡片会显示最新版本徽标、版本数与下载次数。' },
          { title: '查看版本历史', detail: '点应用卡片的版本入口，查看该应用的全部迭代版本与更新说明。' },
          { title: '集成检查更新', detail: '开发者可复制应用卡片提供的"检查更新接口"地址，集成到软件内实现自动检测新版本。' },
          { title: '上传新应用', detail: '右侧点"上传应用"，支持 exe / apk / zip / 7z，单文件最大 2GB；上传后即为该应用的第一个版本。' },
          { title: '管理我的应用', detail: '切到"我上传的应用"视角，可上传新版本（新版本号必须大于当前最新）或删除应用。' },
        ],
        faqs: [],
      },
    ],
  },
  {
    key: 'ai',
    title: 'AI 智能体系统',
    icon: 'fas fa-robot',
    modules: [
      {
        id: 'ai-office',
        name: '办公智能体',
        path: '/ai/office',
        icon: 'fas fa-robot',
        summary: '智能办公助手，支持 Excel 数据分析、PPT 大纲生成、Word 格式化等办公自动化任务，支持上传附件与流式对话。',
        permission: '登录即可',
        tourId: 'page-ai-office',
        steps: [
          { title: '发起对话', detail: '在底部输入框直接说清目标即可，如"帮我分析这份 Excel 的良率趋势并输出结论"。' },
          { title: '添加附件', detail: '点回形针按钮选择文件，或直接把文件拖进对话区、粘贴截图。每条消息最多 4 个附件，单个不超过 10MB，支持 Excel / PDF / Word / PPT / 图片 / 代码与文本文件。' },
          { title: '发送与停止', detail: 'Enter 发送、Shift+Enter 换行；生成过程中发送按钮会变为"停止生成"，点击可随时中断。' },
          { title: '查看产物', detail: '回复中生成的文件会以附件形式挂在消息下方，点击即可在线预览或下载。' },
          { title: '管理历史', detail: '右侧"对话历史"可新建 / 切换 / 删除对话，标题自动取首条消息前 20 字；办公与编程智能体的历史相互独立。' },
        ],
        faqs: [
          { q: 'AI 生成的内容可以直接使用吗？', a: 'AI 生成的内容可能不准确，正式使用前请务必核对关键数据与结论；回复过长时会自动续写，请翻页查看完整内容。' },
        ],
      },
      {
        id: 'ai-coding',
        name: '编程智能体',
        path: '/ai/coding',
        icon: 'fas fa-code',
        summary: '专业编程助手，提供代码审查、Bug 诊断、测试生成、重构建议等开发辅助功能，需要时可实际运行 Python 并回传产物文件。',
        permission: '登录即可',
        tourId: 'page-ai-coding',
        steps: [
          { title: '发起对话', detail: '描述你的问题即可，如"审查这段代码的边界条件"或"帮我写个解析 DCL 文件的脚本"。' },
          { title: '添加附件', detail: '点回形针按钮上传代码与文本文件，或直接拖进对话区、粘贴截图；每条消息最多 4 个、单个不超过 10MB。' },
          { title: '发送与停止', detail: 'Enter 发送、Shift+Enter 换行；生成过程中可点"停止生成"中断。' },
          { title: '代码执行产物', detail: '当智能体实际运行 Python 处理数据时，生成的产物文件（结果文件 / 报表等）会自动挂在回复气泡下方，点击即可预览或下载。' },
          { title: '管理历史', detail: '右侧"对话历史"可新建 / 切换 / 删除对话；办公与编程智能体的历史相互独立。' },
        ],
        faqs: [
          { q: '智能体运行的代码安全吗？', a: '代码仅在系统工作区内执行用于完成你的任务，建议不要主动要求执行涉及敏感信息的操作；生成内容请核对后再用于正式场景。' },
        ],
      },
    ],
  },
  {
    key: 'common',
    title: '通用功能',
    icon: 'fas fa-toolbox',
    modules: [
      {
        id: 'file-preview',
        name: '文件在线预览',
        path: '',
        icon: 'fas fa-eye',
        summary: '在各功能页点击文件链接或"预览"按钮即可在线查看文件，无需下载到本地。支持图片 / PDF / Word / Excel / PPT / 文本 / Markdown 等常见格式。',
        permission: '登录即可',
        steps: [
          { title: '打开预览', detail: '在一键查询、知识仓库等页面点击文件链接或预览按钮，弹出预览窗口。' },
          { title: '全屏查看', detail: '预览弹窗内点"在独立页打开"，可切换到独立页面全屏阅读，关闭后返回原页面。' },
          { title: '不支持的类型', detail: '遇到暂不支持在线预览的格式时，系统会自动转为浏览器下载，下载后本地打开。' },
        ],
        faqs: [
          { q: '文件预览打不开 / 提示类型不支持？', a: '当前在线预览支持图片 / PDF / Word / Excel / PPT / 文本 / Markdown 等常见格式；其他格式会自动转为下载。若支持的类型也打不开，多为文件本身损坏或源路径不可达，请确认文件可正常下载后重试。' },
        ],
      },
      {
        id: 'user',
        name: '个人中心',
        path: '/user',
        icon: 'fas fa-user',
        summary: '查看个人资料、账号信息与功能权限开通状态。页头头像下拉菜单也可进入。',
        permission: '登录即可',
        tourId: 'page-user',
        steps: [
          { title: '个人资料', detail: '查看姓名、所属课别与角色信息。' },
          { title: '账号信息', detail: '查看工号、最近登录时间与登录凭证有效期。' },
          { title: '功能权限', detail: '查看 ICT 程序管理 / 料塔管理 / FT 配方管理 / 点检维护 / 玻璃出入库五项权限的开通状态；部分功能按钮会按权限显示，缺权限请联系管理员开通。' },
        ],
        faqs: [],
      },
      {
        id: 'feedback',
        name: '意见反馈',
        path: '/about',
        icon: 'fas fa-envelope',
        summary: '对系统有新需求或发现了 Bug？进入"关于"页提交反馈，会自动通过邮件通知管理员跟进处理。',
        permission: '登录即可',
        steps: [
          { title: '进入反馈入口', detail: '打开"关于"页，找到"需求反馈与 Bug 报告"卡片。' },
          { title: '填写反馈', detail: '选择类型（新需求 / Bug / 其他），填写标题与详细描述；Bug 请尽量附上操作步骤与现象。' },
          { title: '提交', detail: '点"发送邮件反馈"提交，系统会通过邮件送达管理员；处理进展会在后续沟通中回复。' },
        ],
        faqs: [],
      },
    ],
  },
]

/** 通用常见问题（跨模块） */
export const commonFaqs: HelpFaq[] = [
  { q: '登录页面点登录后没有反应 / 提示错误', a: '请确认账号密码是否正确。如果确认无误仍无法登录，可能是网络连接问题或服务端暂时不可用，请稍后重试。登录成功后系统会自动保存登录态，刷新页面无需重新登录。', icon: 'fas fa-right-to-bracket' },
  { q: '刷新页面后提示需要重新登录', a: '系统会在后台尝试用 refresh_token 静默恢复登录态，正常情况下无需重新输入密码。如果仍然跳转到登录页，可能是登录凭证已过期，请重新登录即可。', icon: 'fas fa-clock-rotate-left' },
  { q: '页面上的某些按钮我看不到', a: '部分操作按钮（如 ICT 上传维护、删除）只对拥有对应权限的人员显示。可在"个人中心"查看自己的权限开通状态，缺权限请联系管理员。', icon: 'fas fa-key' },
  { q: '表格数据为空或加载中卡住', a: '请先点击刷新；若持续为空，可能是查询条件过严或该视角下确实没有数据。可在"个人中心"确认网络正常后重试。', icon: 'fas fa-table' },
  { q: '如何重新观看某个页面的操作引导？', a: '点击页头右上角的"?"图标，选择"重播本页引导"；也可以在帮助中心对应模块卡片上点"开始引导"跳转观看。每个页面的引导只会在首次进入时自动弹出一次。', icon: 'fas fa-route' },
  { q: '下载的大文件很慢或中断了', a: '大文件（如知识仓库内超过 500MB 的文件）采用流式下载并显示进度条，中断后重新点击即可续传重试；下载期间请保持网络稳定、勿关闭页面。', icon: 'fas fa-download' },
  { q: '批量下载的 zip 包解压失败', a: '多为下载不完整所致，请重新打包下载；解压时注意保留完整文件名。若问题持续，请通过"关于"页反馈。', icon: 'fas fa-file-zipper' },
]
