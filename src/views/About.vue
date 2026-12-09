<style lang="css" scoped>
/* 页面布局容器 */
.about-layout {
  height: 100vh;
  width: 100vw;
  background: var(--white);
}

.about-main {
  padding: 0;
  background: var(--background-gray);
}

/* 页面根容器 */
.about-page {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(
    180deg,
    var(--background-gray) 0%,
    var(--white) 40%,
    var(--background-gray) 100%
  );
  padding: var(--spacing-6);
  box-sizing: border-box;
  overflow-y: auto;
}

/* 内容区最大宽度约束 */
.about-content {
  width: 100%;
  max-width: 720px;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-5);
}

/* 通用卡片 */
.about-card {
  width: 100%;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-5) var(--spacing-6);
  transition: all var(--transition-normal) var(--ease-in-out);
  position: relative;
  overflow: hidden;
}

.about-card:hover {
  box-shadow: var(--shadow-lg);
}

/* 卡片顶部装饰条 */
.about-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-color), var(--primary-dark));
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

/* 系统介绍区域 */
.system-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-4);
  padding-bottom: var(--spacing-4);
  border-bottom: 1px solid var(--divider-gray);
}

.system-logo {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  background: rgba(30, 136, 229, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.system-logo img {
  width: 40px;
  height: 40px;
}

.system-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
}

.system-subtitle {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  margin-top: var(--spacing-1);
}

.system-desc {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
}

/* 技术栈标签 */
.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  margin-top: var(--spacing-4);
}

.tech-tag {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-xl);
  font-size: var(--font-size-xs);
  background: var(--background-gray);
  color: var(--text-secondary);
  border: 1px solid var(--divider-gray);
  transition: all var(--transition-fast) var(--ease-in-out);
}

.tech-tag:hover {
  background: var(--primary-light);
  color: var(--primary-color);
  border-color: var(--primary-color);
}

.tech-tag i {
  font-size: 10px;
}

/* 区域标题 */
.section-title {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-4);
}

.section-title i {
  color: var(--primary-color);
}

/* 反馈类型选择 */
.feedback-types {
  display: flex;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-4);
}

.feedback-type-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-4) var(--spacing-3);
  border-radius: var(--radius-md);
  border: 2px solid var(--divider-gray);
  background: var(--white);
  cursor: pointer;
  transition: all var(--transition-normal) var(--ease-in-out);
}

.feedback-type-btn:hover {
  border-color: var(--primary-color);
  background: var(--primary-light);
}

.feedback-type-btn.active {
  border-color: var(--primary-color);
  background: var(--primary-light);
}

.feedback-type-btn i {
  font-size: var(--font-size-2xl);
  color: var(--primary-color);
}

.feedback-type-btn span {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
}

.feedback-type-btn .type-desc {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  font-weight: var(--font-weight-normal);
}

/* 反馈表单 */
.feedback-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.form-row {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.form-row label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.form-row label i {
  color: var(--primary-color);
  font-size: var(--font-size-xs);
}

.form-row :deep(.el-input__wrapper),
.form-row :deep(.el-textarea__inner) {
  border-radius: var(--radius-md);
  box-shadow: none;
  border: 1px solid var(--divider-gray);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.form-row :deep(.el-input__wrapper:hover),
.form-row :deep(.el-textarea__inner:hover) {
  border-color: var(--primary-color);
}

.form-row :deep(.el-input__wrapper.is-focus),
.form-row :deep(.el-textarea__inner:focus) {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-3);
  margin-top: var(--spacing-2);
}

/* 联系管理员卡片 */
.contact-card {
  width: 100%;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-5) var(--spacing-6);
  transition: all var(--transition-normal) var(--ease-in-out);
  position: relative;
  overflow: hidden;
}

.contact-card:hover {
  box-shadow: var(--shadow-lg);
}

.contact-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--success-color), #05a050);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.contact-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3) var(--spacing-4);
  border-radius: var(--radius-md);
  background: var(--background-gray);
  transition: all var(--transition-fast) var(--ease-in-out);
}

.contact-item:hover {
  background: var(--primary-light);
}

.contact-avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: rgba(30, 136, 229, 0.08);
  color: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-base);
  flex-shrink: 0;
}

.contact-info {
  flex: 1;
  min-width: 0;
}

.contact-name {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
}

.contact-email {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
}

.contact-action {
  flex-shrink: 0;
}

/* 版本信息 */
.version-info {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-3);
  font-size: var(--font-size-xs);
  color: var(--gray-500);
}

.version-info span {
  display: flex;
  align-items: center;
  gap: var(--spacing-1);
}

.version-info i {
  font-size: 10px;
}

/* 响应式 */
@media (max-width: 768px) {
  .about-page {
    padding: var(--spacing-3);
  }

  .about-card,
  .contact-card {
    padding: var(--spacing-4);
  }

  .feedback-types {
    flex-direction: column;
  }

  .system-header {
    flex-direction: column;
    text-align: center;
  }
}
</style>

<template lang="html">
  <div class="about-layout">
    <el-container style="height: 100%">
      <el-header height="60px">
        <HeadLine title="关于系统" :center="false" />
      </el-header>
      <el-main class="about-main">
        <div class="about-page">
          <div class="about-content">
            <!-- 系统介绍 -->
            <div class="about-card">
              <div class="system-header">
                <div class="system-logo">
                  <img src="@/assets/ui/logo.png" alt="logo" />
                </div>
                <div>
                  <h2 class="system-title">SMT 生产管理系统</h2>
                  <p class="system-subtitle">一站式生产管理解决方案</p>
                </div>
              </div>
              <p class="system-desc">
                本系统整合了生产线管理、料塔仓储、知识库、应用商店等核心功能模块，为 SMT 生产线提供从数据查询、点检维护到知识管理的全面支持，助力生产效率和质量管理提升。
              </p>
              <div class="tech-stack">
                <span class="tech-tag"><i class="fab fa-vuejs"></i> Vue 3</span>
                <span class="tech-tag"><i class="fas fa-bolt"></i> Vite</span>
                <span class="tech-tag"><i class="fas fa-cube"></i> Element Plus</span>
                <span class="tech-tag"><i class="fas fa-code"></i> TypeScript</span>
                <span class="tech-tag"><i class="fas fa-layer-group"></i> Pinia</span>
                <span class="tech-tag"><i class="fas fa-route"></i> Vue Router</span>
              </div>
            </div>

            <!-- 需求与反馈 -->
            <div class="about-card">
              <h3 class="section-title">
                <i class="fas fa-paper-plane"></i>
                需求反馈与 Bug 报告
              </h3>
              <p class="system-desc" style="margin-bottom: var(--spacing-4);">
                你的反馈是我们改进的动力。如果你有新功能需求或发现了 Bug，请选择下方类型并提交反馈，我们会尽快处理。
              </p>

              <!-- 反馈类型选择 -->
              <div class="feedback-types">
                <div
                  class="feedback-type-btn"
                  :class="{ active: feedbackType === 'feature' }"
                  @click="feedbackType = 'feature'"
                >
                  <i class="fas fa-lightbulb"></i>
                  <span>功能需求</span>
                  <span class="type-desc">新功能建议</span>
                </div>
                <div
                  class="feedback-type-btn"
                  :class="{ active: feedbackType === 'bug' }"
                  @click="feedbackType = 'bug'"
                >
                  <i class="fas fa-bug"></i>
                  <span>Bug 报告</span>
                  <span class="type-desc">问题与错误反馈</span>
                </div>
                <div
                  class="feedback-type-btn"
                  :class="{ active: feedbackType === 'other' }"
                  @click="feedbackType = 'other'"
                >
                  <i class="fas fa-comment-dots"></i>
                  <span>其他建议</span>
                  <span class="type-desc">改进意见</span>
                </div>
              </div>

              <!-- 反馈表单 -->
              <div class="feedback-form">
                <div class="form-row">
                  <label>
                    <i class="fas fa-heading"></i>
                    {{ feedbackType === 'bug' ? '问题标题' : '需求标题' }}
                  </label>
                  <el-input v-model="feedbackTitle" placeholder="简要描述你的反馈" maxlength="50" clearable />
                </div>
                <div class="form-row">
                  <label>
                    <i class="fas fa-align-left"></i>
                    {{ feedbackType === 'bug' ? '问题描述' : '需求描述' }}
                  </label>
                  <el-input
                    v-model="feedbackContent"
                    type="textarea"
                    :rows="4"
                    :placeholder="feedbackPlaceholder"
                    maxlength="2000"
                    show-word-limit
                    @paste="handlePaste"
                  />
                </div>

                <!-- 附件上传 -->
                <div class="form-row">
                  <label>
                    <i class="fas fa-paperclip"></i>
                    附件（可选，支持图片、PDF、Office文档、文本文件，单个≤10MB，最多5个）
                  </label>
                  <el-upload
                    v-model:file-list="attachmentFileList"
                    :auto-upload="false"
                    :limit="5"
                    :on-exceed="handleExceed"
                    :on-change="handleAttachmentChange"
                    accept=".png,.jpg,.jpeg,.gif,.webp,.pdf,.doc,.docx,.xls,.xlsx,.txt,.log,.csv"
                    multiple
                    list-type="text"
                  >
                    <el-button type="primary" plain>
                      <i class="fas fa-cloud-upload-alt"></i>&nbsp;选择文件
                    </el-button>
                    <template #tip>
                      <div class="el-upload__tip">
                        支持粘贴截图（Ctrl+V）直接添加
                      </div>
                    </template>
                  </el-upload>
                </div>

                <div class="form-actions">
                  <el-button round @click="clearFeedback">
                    <i class="fas fa-eraser"></i>&nbsp;清空
                  </el-button>
                  <el-button type="primary" round :loading="submitting" @click="submitFeedback">
                    <i v-if="!submitting" class="fas fa-paper-plane"></i>&nbsp;提交反馈
                  </el-button>
                </div>
              </div>
            </div>

            <!-- 联系管理员 -->
            <div class="contact-card">
              <h3 class="section-title">
                <i class="fas fa-address-book"></i>
                联系系统管理员
              </h3>
              <p class="system-desc" style="margin-bottom: var(--spacing-4);">
                如需紧急处理或更详细的沟通，可以直接联系以下系统管理员：
              </p>
              <div class="contact-list">
                <div class="contact-item">
                  <div class="contact-avatar">
                    <i class="fas fa-user-tie"></i>
                  </div>
                  <div class="contact-info">
                    <div class="contact-name">Jinyi He</div>
                    <div class="contact-email">JINYI.HE@INNOLUX.COM</div>
                  </div>
                  <div class="contact-action">
                    <el-button type="primary" round size="small" @click="copyEmail('JINYI.HE@INNOLUX.COM')">
                      <i class="fas fa-copy"></i>&nbsp;复制邮箱
                    </el-button>
                  </div>
                </div>
                <div class="contact-item">
                  <div class="contact-avatar">
                    <i class="fas fa-user-tie"></i>
                  </div>
                  <div class="contact-info">
                    <div class="contact-name">Jingui Li</div>
                    <div class="contact-email">JINGUI.LI@INNOLUX.COM</div>
                  </div>
                  <div class="contact-action">
                    <el-button type="primary" round size="small" @click="copyEmail('JINGUI.LI@INNOLUX.COM')">
                      <i class="fas fa-copy"></i>&nbsp;复制邮箱
                    </el-button>
                  </div>
                </div>
              </div>
            </div>

            <!-- 版本信息 -->
            <div class="version-info">
              <span><i class="fas fa-code-branch"></i> Version 1.0.0</span>
              <span><i class="fas fa-calendar"></i> 2026</span>
              <span><i class="fas fa-copyright"></i> SMT Team</span>
            </div>
          </div>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { UploadFile, UploadProps, UploadRawFile } from 'element-plus'
import HeadLine from '@/components/base/HeadLine.vue'
import { submitFeedback as submitFeedbackApi, type FeedbackType } from '@/api/Feedback'
import { uploadAttachment } from '@/api/Message'
import { copyToClipboard } from '@/utils/clipboard'

// 反馈类型：feature / bug / other
const feedbackType = ref<FeedbackType>('feature')
const feedbackTitle = ref('')
const feedbackContent = ref('')
const submitting = ref(false)

// 附件相关
const attachmentFileList = ref<UploadFile[]>([])
const uploadedAttachmentIds = ref<string[]>([])

// 根据反馈类型动态显示占位符
const feedbackPlaceholder = computed(() => {
  switch (feedbackType.value) {
    case 'bug':
      return '请描述 Bug 的复现步骤、期望行为和实际表现……'
    case 'feature':
      return '请描述你希望新增的功能、使用场景和期望效果……'
    default:
      return '请输入你的建议或改进意见……'
  }
})

// 清空反馈表单
function clearFeedback() {
  feedbackTitle.value = ''
  feedbackContent.value = ''
  attachmentFileList.value = []
  uploadedAttachmentIds.value = []
}

function validateAttachmentSize(file: File) {
  if (file.size > 10 * 1024 * 1024) {
    ElMessage.error(`文件 ${file.name} 超过 10MB 限制`)
    return false
  }
  return true
}

const handleAttachmentChange: UploadProps['onChange'] = (file) => {
  if (file.raw && !validateAttachmentSize(file.raw)) {
    attachmentFileList.value = attachmentFileList.value.filter((item) => item.uid !== file.uid)
  }
}

// 超出数量限制
function handleExceed() {
  ElMessage.warning('最多只能上传 5 个附件')
}

// 粘贴截图处理
async function handlePaste(e: ClipboardEvent) {
  const items = e.clipboardData?.items
  if (!items) return

  for (const item of items) {
    if (item.type.startsWith('image/')) {
      e.preventDefault()
      const file = item.getAsFile()
      if (file) {
        // 检查数量限制
        if (attachmentFileList.value.length >= 5) {
          ElMessage.warning('最多只能上传 5 个附件')
          return
        }
        if (!validateAttachmentSize(file)) return
        // 添加到文件列表
        const uploadFile: UploadFile = {
          name: file.name || `screenshot_${Date.now()}.png`,
          size: file.size,
          raw: file as UploadRawFile,
          status: 'ready',
          uid: Date.now(),
        }
        attachmentFileList.value.push(uploadFile)
        ElMessage.success('截图已添加')
      }
      break
    }
  }
}

// 上传所有附件
async function uploadAllAttachments(): Promise<string[]> {
  const ids: string[] = []
  for (const file of attachmentFileList.value) {
    if (file.raw) {
      try {
        const res = await uploadAttachment(file.raw)
        ids.push(res.id)
      } catch (e) {
        console.error('上传附件失败:', file.name, e)
        ElMessage.error(`附件 ${file.name} 上传失败`)
        throw e
      }
    }
  }
  return ids
}

// 提交反馈（后端落库 + 扇出管理员消息中心 + 邮件短通知）
async function submitFeedback() {
  if (!feedbackTitle.value.trim()) {
    ElMessage.warning('请填写反馈标题')
    return
  }
  if (!feedbackContent.value.trim()) {
    ElMessage.warning('请填写反馈内容')
    return
  }
  if (submitting.value) return
  if (attachmentFileList.value.some((file) => file.raw && !validateAttachmentSize(file.raw))) return
  submitting.value = true
  try {
    // 先上传附件
    let attachmentIds: string[] = []
    if (attachmentFileList.value.length > 0) {
      attachmentIds = await uploadAllAttachments()
    }

    await submitFeedbackApi({
      type: feedbackType.value,
      title: feedbackTitle.value.trim(),
      content: feedbackContent.value.trim(),
      attachment_ids: attachmentIds,
    })
    ElMessage.success('反馈已提交，管理员将在消息中心查看并处理')
    clearFeedback()
  } catch (err) {
    console.error('反馈发送失败:', err)
    ElMessage.error(err instanceof Error ? err.message : '反馈发送失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}

// 复制管理员邮箱到剪贴板，私信由用户自行到邮箱发送。
async function copyEmail(email: string) {
  try {
    await copyToClipboard(email)
    ElMessage.success(`已复制 ${email}，请粘贴到你的邮箱发送`)
  } catch {
    ElMessage.error(`复制失败，请手动复制：${email}`)
  }
}
</script>
