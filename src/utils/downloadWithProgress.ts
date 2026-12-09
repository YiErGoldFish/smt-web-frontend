import { ElMessage } from 'element-plus'
import { ref } from 'vue'
import type { AxiosResponse } from 'axios'
import { downloadBlob } from '@/api/request'

/** 格式化字节数为可读字符串 */
function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`
}

// 注入样式（与上传弹窗风格对齐）
const styleId = 'download-progress-style'
if (!document.getElementById(styleId)) {
  const style = document.createElement('style')
  style.id = styleId
  style.textContent = `
    /* 下载进度弹窗：与上传弹窗风格保持一致 */
    .dp-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2000;
      animation: dp-fade-in 0.2s ease-out;
    }
    @keyframes dp-fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .dp-dialog {
      background: #fff;
      border-radius: 12px;
      border: 1px solid #e5e6eb;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
      width: min(480px, 92vw);
      overflow: hidden;
      animation: dp-slide-up 0.25s ease-out;
    }
    @keyframes dp-slide-up {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    /* 头部：与上传弹窗一致 */
    .dp-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 20px 24px 16px;
      border-bottom: 1px solid #e5e6eb;
      background: linear-gradient(180deg, rgba(30, 136, 229, 0.08) 0%, #fff 100%);
    }
    .dp-header-icon {
      width: 44px;
      height: 44px;
      border-radius: 8px;
      background: rgba(30, 136, 229, 0.1);
      color: #1e88e5;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      flex-shrink: 0;
    }
    .dp-header-text {
      min-width: 0;
      flex: 1;
    }
    .dp-title {
      font-size: 16px;
      font-weight: 600;
      color: #1d2129;
      margin: 0;
    }
    .dp-subtitle {
      font-size: 12px;
      color: #86909c;
      margin: 4px 0 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* 主体内容区 */
    .dp-body {
      padding: 20px 24px;
    }
    /* 进度条区域：与上传进度条一致 */
    .dp-progress-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .dp-progress-track {
      flex: 1;
      height: 8px;
      background: #f2f3f5;
      border-radius: 4px;
      overflow: hidden;
    }
    .dp-progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #1e88e5, #42a5f5);
      border-radius: 4px;
      transition: width 0.3s ease;
    }
    .dp-progress-fill.completed {
      background: linear-gradient(90deg, #52c41a, #73d137);
    }
    .dp-percent {
      font-size: 14px;
      font-weight: 500;
      color: #1e88e5;
      min-width: 3.5em;
      text-align: right;
    }
    .dp-percent.completed {
      color: #52c41a;
    }
    /* 底部信息行 */
    .dp-info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 12px;
    }
    .dp-size {
      font-size: 12px;
      color: #86909c;
    }
    .dp-tip {
      font-size: 12px;
      color: #86909c;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .dp-tip i {
      color: #1e88e5;
    }
    /* 底部按钮区 */
    .dp-footer {
      padding: 16px 24px 20px;
      border-top: 1px solid #e5e6eb;
      display: flex;
      justify-content: flex-end;
    }
    .dp-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 20px;
      border-radius: 20px;
      border: none;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .dp-btn-primary {
      background: linear-gradient(135deg, #1e88e5, #42a5f5);
      color: #fff;
    }
    .dp-btn-primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(30, 136, 229, 0.35);
    }
  `
  document.head.appendChild(style)
}

/**
 * 创建下载进度弹窗 DOM
 */
function createProgressDialog(filename: string) {
  // 创建遮罩层
  const overlay = document.createElement('div')
  overlay.className = 'dp-overlay'

  // 创建弹窗
  const dialog = document.createElement('div')
  dialog.className = 'dp-dialog'

  // 头部
  const header = document.createElement('div')
  header.className = 'dp-header'
  header.innerHTML = `
    <div class="dp-header-icon">
      <i class="fas fa-download"></i>
    </div>
    <div class="dp-header-text">
      <h3 class="dp-title">文件下载</h3>
      <p class="dp-subtitle" title="${filename}">${filename}</p>
    </div>
  `

  // 主体
  const body = document.createElement('div')
  body.className = 'dp-body'
  body.innerHTML = `
    <div class="dp-progress-row">
      <div class="dp-progress-track">
        <div class="dp-progress-fill" style="width: 0%"></div>
      </div>
      <span class="dp-percent">0%</span>
    </div>
    <div class="dp-info-row">
      <span class="dp-size">0 B / 未知</span>
      <span class="dp-tip">
        <i class="fas fa-circle-info"></i>
        下载中，请勿关闭页面
      </span>
    </div>
  `

  dialog.appendChild(header)
  dialog.appendChild(body)
  overlay.appendChild(dialog)
  document.body.appendChild(overlay)

  // 获取可更新的元素
  const progressFill = body.querySelector('.dp-progress-fill') as HTMLElement
  const percentText = body.querySelector('.dp-percent') as HTMLElement
  const sizeText = body.querySelector('.dp-size') as HTMLElement
  const tipText = body.querySelector('.dp-tip') as HTMLElement

  return {
    overlay,
    updateProgress(loaded: number, total: number) {
      let percent = 0
      if (total > 0) {
        percent = Math.round((loaded / total) * 100)
        sizeText.textContent = `${formatBytes(loaded)} / ${formatBytes(total)}`
      } else {
        sizeText.textContent = `${formatBytes(loaded)} / 未知`
      }
      progressFill.style.width = `${percent}%`
      percentText.textContent = `${percent}%`
    },
    finish(tip = '下载完成，请在浏览器下载管理中查看') {
      progressFill.style.width = '100%'
      progressFill.classList.add('completed')
      percentText.textContent = '100%'
      percentText.classList.add('completed')
      if (tipText) {
        tipText.innerHTML =
          `<i class="fas fa-check-circle" style="color: #52c41a"></i> ${tip}`
      }
      // 添加完成按钮
      const footer = document.createElement('div')
      footer.className = 'dp-footer'
      footer.innerHTML = `<button class="dp-btn dp-btn-primary"><i class="fas fa-check"></i> 完成</button>`
      dialog.appendChild(footer)
      // 绑定按钮事件
      const btn = footer.querySelector('button')
      if (btn) {
        btn.addEventListener('click', () => {
          if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay)
          }
        })
      }
    },
    close() {
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay)
      }
    },
  }
}

/**
 * 带进度条的文件下载
 * @param downloadFn 下载函数，接收进度回调，返回 AxiosResponse
 * @param fallbackName 备用文件名
 */
export async function downloadWithProgress(
  downloadFn: (onProgress: (loaded: number, total: number) => void) => Promise<AxiosResponse | void>,
  fallbackName: string,
): Promise<void> {
  // 创建进度弹窗
  const progress = createProgressDialog(fallbackName)

  // 记录开始时间，用于确保弹窗至少显示一段时间
  const startTime = Date.now()
  const MIN_DISPLAY_TIME = 500 // 至少显示 500ms

  try {
    const response = await downloadFn((loaded, total) => {
      progress.updateProgress(loaded, total)
    })

    // 确保弹窗至少显示一段时间，避免小文件下载太快看不到
    const elapsed = Date.now() - startTime
    if (elapsed < MIN_DISPLAY_TIME) {
      await new Promise((resolve) => setTimeout(resolve, MIN_DISPLAY_TIME - elapsed))
    }

    if (response) {
      // 下载完成，触发浏览器保存
      downloadBlob(response, fallbackName)
      progress.finish()
    } else {
      // 调用方已自行落盘（如 File System Access API 流式写入）
      progress.finish('下载完成，文件已保存到你选择的位置')
    }
  } catch (error) {
    console.error('下载失败:', error)
    progress.close()
    // 用户取消保存对话框不算失败，静默返回
    if (error instanceof DOMException && error.name === 'AbortError') return
    // 透出调用方抛出的真实原因（如后端信封 message），无则用通用提示
    ElMessage.error(error instanceof Error && error.message ? error.message : '下载失败，请重试')
  }
}
