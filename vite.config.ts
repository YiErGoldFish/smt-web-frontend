import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// 本机多后端调试时可用 VITE_API_PROXY_TARGET 覆盖，默认不动
const apiProxyTarget = process.env.VITE_API_PROXY_TARGET || 'http://127.0.0.1:8000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  // 使用根路径，确保子路由刷新时资源正确加载
  base: '/',
  build: {
    // 兼容老版本 Chrome/Edge（90~106）：Vite 8 默认目标 chrome107，
    // 老浏览器解析新语法会白屏；缺的运行时 API 由 src/polyfills.ts 补齐
    target: 'chrome87',
    // office 预览（pdfjs 等）已按格式懒加载，单包天然偏大，属预期内；
    // 阈值只用于拦截新增的异常大包，不再对已知大包报警
    chunkSizeWarningLimit: 6000,
    rolldownOptions: {
      // 关闭 @vueuse/core（element-plus 传递依赖）中不规范 #__PURE__ 注释的警告，
      // 该警告由库自身引起，不影响产物功能
      checks: {
        invalidAnnotation: false,
      },
      output: {
        // 大型三方库拆独立 chunk：减小单包体积、利用缓存、加快首屏加载
        // 注意：不要给 @vue-office 建统一 group，否则四种格式会被合并成一个大包，
        // 抵消 FilePreviewContent 里按格式 defineAsyncComponent 的懒加载
        codeSplitting: {
          groups: [
            { name: 'element-plus', test: /[\\/]node_modules[\\/](element-plus|@element-plus)[\\/]/ },
            { name: 'xlsx', test: /[\\/]node_modules[\\/]xlsx[\\/]/ },
            // vendor 兜底必须排除按需加载的库：office 预览（defineAsyncComponent）
            // 和 echarts（仅看板页使用），否则会被兜进首屏 vendor 包
            { name: 'vendor', test: /[\\/]node_modules[\\/](?!(@vue-office|echarts|zrender)[\\/])/ },
          ],
        },
      },
    },
  },
  server: {
    // 项目位于网络盘（Z:），原生文件监听不可用，改用轮询保证 HMR
    watch: {
      usePolling: true,
      interval: 1000,
    },
    // 开发环境代理：将 /api 请求代理到后端，避免跨站 Cookie 问题
    proxy: {
      '/api': {
        target: apiProxyTarget,
        changeOrigin: true,
      },
    },
  },
})
