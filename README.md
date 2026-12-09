# SMT_WEB Frontend — SMT 产线管理平台前端

Vue 3 + TypeScript 单页应用，对接 [smt-web-backend](https://github.com/YiErGoldFish/smt-web-backend)。覆盖生产线管理、料塔管理、AI 智能体三大系统，以及登录、用户权限分配、消息中心、帮助与反馈等公共页面。

> 仓库不含任何真实凭据：`.env` / `.env.production` 仅包含接口前缀 `/api/v1`。

---

## 功能

### 生产线管理

| 页面 | 说明 |
|---|---|
| 生产数据 | ECharts 看板：NG 率趋势、作业量柱状图、目标值维护 |
| 一键查询 | 按 LOTID / 文件类型 / 站点类型检索，附件在线预览、批量下载（含后台打包任务） |
| 样品管理 | 样品台账、状态与到期信息 |
| ICT 维护 | ICT 标准与站点维护 |
| 开班点检 | 点检任务执行、图片证据、NG 结果处理 |

### 料塔管理

| 页面 | 说明 |
|---|---|
| 知识库 | 分片上传、目录树、文件预览与通知 |
| 出入库 | 料架出入库数据与异常清理 |
| 玻璃存储 | 玻璃入库、审核、出库流程 |
| 应用商店 | 应用/版本浏览、下载、大文件上传进度 |

### AI 智能体

| 页面 | 说明 |
|---|---|
| 办公助手 | Excel/PPT/Word 文档处理，支持附件上传与流式回复 |
| 编程助手 | 代码生成与调试，工具调用过程可视化 |
| 会话能力 | 多会话管理、SSE 流式输出、`ask_user` 提问卡片、上下文用量条、消息产物下载 |

### 公共

登录（双 Token 自动续期）、用户管理、模块档位权限分配、消息中心、操作引导（onboarding tour）、帮助、关于与反馈、404。

## 技术栈

| 分类 | 技术 |
|---|---|
| 框架 | Vue 3.5（Composition API + `<script setup>`）/ TypeScript 6 |
| 构建 | Vite 8（Rolldown） |
| UI | Element Plus 2.14 + 图标库 |
| 状态 | Pinia 3 |
| 路由 | Vue Router 5（懒加载 + 权限守卫） |
| 图表 | ECharts 6 |
| 文档预览 | @vue-office（docx / xlsx / pdf / pptx，按格式懒加载）+ xlsx |
| 网络 | axios（拦截器、单飞刷新、统一响应解包） |
| 内容安全 | marked + DOMPurify |
| 其他 | SSE 流式、下载进度、剪贴板、附件预览 |

## 架构

```
src/
├── api/          11 个按业务拆分的 API 模块 + request.ts 统一封装
├── components/   AI / 点检 / 玻璃 / 知识库 / 产品 / 样品 / 通用组件
├── constants/    权限模块矩阵（与后端档位一一对应）
├── layouts/      Line / Tower / AI 三套系统外壳
├── router/       路由表 + 权限守卫
├── stores/       用户、权限、聊天、消息、引导
├── tours/        分系统引导步骤注册
├── types/        按模块拆分的类型定义
├── utils/        SSE、流式下载、带进度下载、预览、剪贴板、Markdown
└── views/        页面（Line / Tower / AI / 公共）
```

请求链路：`axios 拦截器 → 统一响应信封解包 → 401 单飞刷新 → 失败重放`。权限为**路由 + 页面双层**：`meta.module` 守卫负责入口拦截，页面内再按档位隐藏控件，后端 `403` 兜底。

## 工程细节

- **双 Token 续期**：Access Token 只存内存；并发 401 共享同一次 refresh（single-flight），避免刷新风暴。
- **构建优化**：Element Plus / xlsx / vendor 手动拆包；Office 预览与 ECharts 保持懒加载，避免被兜底 vendor 包合并。
- **兼容性**：构建目标 `chrome87`，`src/polyfills.ts` 补齐旧版 Chromium 缺失的运行时 API（目标设备为产线老版本浏览器）。
- **流式下载**：大文件支持流式响应与进度展示；超阈值任务转后台打包，前端轮询/通知后下载。
- **开发环境**：项目可能位于网络盘，Vite `watch.usePolling` 已开启以保证 HMR。

## 快速开始

```bash
npm install

npm run dev        # 开发（/api 代理到 http://127.0.0.1:8000）
npm run build      # 类型检查 + 生产构建
npm run type-check # 仅类型检查
npm run preview    # 预览构建产物
npm run format     # Prettier 格式化
```

- 后端地址可通过环境变量覆盖：`VITE_API_PROXY_TARGET=http://127.0.0.1:8001 npm run dev`
- 接口前缀由 `VITE_API_URL=/api/v1` 提供，开发环境经 Vite 代理转发，避免跨站 Cookie 问题
- 生产部署：`dist/` 静态托管 + Nginx 反代 `/api`（示例见后端仓库 `docs/nginx.conf`）

## 文档

- [API接口文档.md](API接口文档.md)：全量接口、响应信封与错误码约定

## 说明

- 本项目为脱敏后的通用版本，不含任何公司数据与内网地址。
- 仓库未附开源许可证；默认仅用于学习与交流。
