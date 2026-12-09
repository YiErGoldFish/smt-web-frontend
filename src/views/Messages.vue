<style lang="css" scoped>
.common-layout {
  height: 100vh;
  width: 100vw;
  display: flex;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
}

/* el-main 自带 padding，去掉后由 messages-content 控制内容边距 */
.messages-main {
  padding: 0;
}

.messages-content {
  flex: 1;
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.messages-card {
  background: var(--card-bg);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-title i {
  color: var(--primary-color);
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  background: var(--bg-color);
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid transparent;
}

.message-item:hover {
  border-color: var(--primary-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.message-item.unread {
  background: rgba(var(--el-color-primary-rgb), 0.05);
}

.message-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.message-icon.feedback {
  background: rgba(var(--el-color-warning-rgb), 0.15);
  color: var(--el-color-warning);
}

.message-icon.reply {
  background: rgba(var(--el-color-success-rgb), 0.15);
  color: var(--el-color-success);
}

.message-icon.status_change {
  background: rgba(var(--el-color-info-rgb), 0.15);
  color: var(--el-color-info);
}

.message-icon.expiry {
  background: rgba(var(--el-color-danger-rgb), 0.15);
  color: var(--el-color-danger);
}

.message-icon.announcement {
  background: rgba(var(--el-color-primary-rgb), 0.15);
  color: var(--el-color-primary);
}

.message-icon.account_apply {
  background: rgba(var(--el-color-success-rgb), 0.15);
  color: var(--el-color-success);
}

.message-icon.file_pack {
  background: rgba(var(--el-color-success-rgb), 0.15);
  color: var(--el-color-success);
}

.message-icon.agent {
  background: rgba(var(--el-color-primary-rgb), 0.15);
  color: var(--el-color-primary);
}

.message-icon.check {
  background: rgba(var(--el-color-primary-rgb), 0.15);
  color: var(--el-color-primary);
}

.message-icon.check_ng {
  background: rgba(var(--el-color-danger-rgb), 0.15);
  color: var(--el-color-danger);
}

.message-icon.sample {
  background: rgba(var(--el-color-warning-rgb), 0.15);
  color: var(--el-color-warning);
}

.message-icon.glass {
  background: rgba(var(--el-color-info-rgb), 0.15);
  color: var(--el-color-info);
}

.message-icon.knowledge {
  background: rgba(var(--el-color-success-rgb), 0.15);
  color: var(--el-color-success);
}

.message-icon.appstore {
  background: rgba(var(--el-color-primary-rgb), 0.15);
  color: var(--el-color-primary);
}

.message-icon.ict {
  background: rgba(var(--el-color-warning-rgb), 0.15);
  color: var(--el-color-warning);
}

.message-icon.security {
  background: rgba(var(--el-color-danger-rgb), 0.12);
  color: var(--el-color-danger);
}

/* 管理员操作栏 */
.admin-toolbar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-color);
}

.message-body {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.message-title {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-color);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.message-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: var(--text-secondary);
}

.message-sender {
  display: flex;
  align-items: center;
  gap: 4px;
}

.message-time {
  display: flex;
  align-items: center;
  gap: 4px;
}

.message-preview {
  font-size: 13px;
  color: var(--text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 4px;
}

.message-attachments {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.message-attachments i {
  color: var(--primary-color);
}

.unread-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--el-color-danger);
  flex-shrink: 0;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
}

.empty-state i {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-state p {
  font-size: 14px;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

/* 消息详情抽屉 */
.message-detail {
  padding: 20px;
}

.detail-header {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-color);
}

.detail-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 8px;
}

.detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 13px;
  color: var(--text-secondary);
}

.detail-meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.detail-content {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-color);
  white-space: pre-wrap;
  margin-bottom: 20px;
}

.detail-attachments {
  margin-bottom: 20px;
}

.pack-download-tip {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.detail-attachments-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
  margin-bottom: 12px;
}

.attachment-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.attachment-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: var(--bg-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.attachment-item:hover {
  background: rgba(var(--el-color-primary-rgb), 0.1);
}

.attachment-icon {
  font-size: 20px;
  color: var(--primary-color);
}

.attachment-info {
  display: flex;
  flex-direction: column;
}

.attachment-name {
  font-size: 13px;
  color: var(--text-color);
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.attachment-size {
  font-size: 11px;
  color: var(--text-secondary);
}

/* 管理员操作区 */
.admin-actions {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.admin-actions-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
  margin-bottom: 12px;
}

.status-buttons {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.reply-area {
  margin-top: 16px;
}

.reply-area-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
  margin-bottom: 8px;
}

/* 状态标签 */
.status-tag {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status-tag.open {
  background: rgba(var(--el-color-warning-rgb), 0.15);
  color: var(--el-color-warning);
}

.status-tag.processing {
  background: rgba(var(--el-color-primary-rgb), 0.15);
  color: var(--el-color-primary);
}

.status-tag.resolved {
  background: rgba(var(--el-color-success-rgb), 0.15);
  color: var(--el-color-success);
}

.status-tag.pinned {
  background: rgba(var(--el-color-primary-rgb), 0.15);
  color: var(--el-color-primary);
}
</style>

<template>
  <div class="common-layout">
    <el-container style="height: 100%">
      <el-header height="60px">
        <HeadLine title="消息中心" :center="false" />
      </el-header>
      <el-main class="messages-main">
        <div class="messages-content">
      <div class="messages-card">
        <h2 class="section-title">
          <i class="fas fa-inbox"></i>
          我的消息
        </h2>

        <!-- Tab 切换 -->
        <el-tabs v-model="activeTab" @tab-change="handleTabChange">
          <el-tab-pane label="全部" name="all" />
          <el-tab-pane v-if="userStore.is_admin" label="用户反馈" name="feedback" />
          <el-tab-pane v-if="userStore.is_admin" label="账号申请" name="account_apply" />
          <el-tab-pane label="系统公告" name="announcement" />
          <el-tab-pane label="AI 任务" name="agent" />
          <el-tab-pane label="系统提醒" name="system" />
          <el-tab-pane label="已读" name="read" />
        </el-tabs>

        <!-- 管理员操作栏 -->
        <div v-if="userStore.is_admin && activeTab === 'announcement'" class="admin-toolbar">
          <el-button type="primary" @click="showBroadcastDialog = true">
            <i class="fas fa-bullhorn"></i>&nbsp;发布公告
          </el-button>
        </div>

        <!-- 消息列表 -->
        <div v-if="loading" class="empty-state">
          <i class="fas fa-spinner fa-spin"></i>
          <p>加载中...</p>
        </div>
        <div v-else-if="messages.length === 0" class="empty-state">
          <i class="fas fa-inbox"></i>
          <p>暂无消息</p>
        </div>
        <div v-else class="message-list">
          <div v-for="msg in messages" :key="msg.id" class="message-item" :class="{ unread: !msg.read_at }"
            @click="openDetail(msg)">
            <div class="message-icon" :class="msg.msg_type">
              <i :class="getIcon(msg.msg_type)"></i>
            </div>
            <div class="message-body">
              <div class="message-header">
                <span class="message-title">{{ msg.title }}</span>
                <span v-if="!msg.read_at" class="unread-dot"></span>
                <span v-if="msg.status !== 'open'" class="status-tag" :class="msg.status">
                  {{ getStatusLabel(msg.status) }}
                </span>
              </div>
              <div class="message-meta">
                <span class="message-sender">
                  <i class="fas fa-user"></i>
                  {{ msg.sender_name || '系统' }}
                </span>
                <span class="message-time">
                  <i class="fas fa-clock"></i>
                  {{ formatTime(msg.created_at) }}
                </span>
              </div>
              <div v-if="msg.content" class="message-preview">
                {{ msg.content }}
              </div>
              <div v-if="msg.attachments?.length" class="message-attachments">
                <i class="fas fa-paperclip"></i>
                <span>{{ msg.attachments.length }} 个附件</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 分页 -->
        <div v-if="total > pageSize" class="pagination">
          <el-pagination v-model:current-page="currentPage" :page-size="pageSize" :total="total"
            layout="prev, pager, next" @current-change="loadMessages" />
        </div>
      </div>
        </div>
      </el-main>
    </el-container>

    <!-- 消息详情抽屉 -->
    <el-drawer v-model="drawerVisible" :title="currentMessage?.title" size="500px" direction="rtl">
      <div v-if="currentMessage" class="message-detail">
        <div class="detail-header">
          <div class="detail-meta">
            <span class="detail-meta-item">
              <i class="fas fa-user"></i>
              来自：{{ currentMessage.sender_name || '系统' }}
            </span>
            <span class="detail-meta-item">
              <i class="fas fa-clock"></i>
              {{ formatTime(currentMessage.created_at) }}
            </span>
            <span v-if="currentMessage.status !== 'open'" class="status-tag" :class="currentMessage.status">
              {{ getStatusLabel(currentMessage.status) }}
            </span>
          </div>
        </div>

        <div class="detail-content">
          {{ currentMessage.content }}
        </div>

        <!-- 后台打包完成消息：产物下载入口 -->
        <div v-if="currentMessage.ref_type === 'file_pack' && currentMessage.ref_id" class="detail-attachments">
          <el-button type="primary" :loading="packDownloading" @click="downloadPackFile">
            <i class="fas fa-download"></i>&nbsp;下载打包文件
          </el-button>
          <div class="pack-download-tip">文件到期自动清理；若已过期请重新发起批量下载</div>
        </div>

        <!-- AI 任务消息：跳回产生该任务的智能体会话 -->
        <div v-if="currentMessage.ref_type?.startsWith('agent_') && currentMessage.ref_id" class="detail-attachments">
          <el-button type="primary" @click="openAgentSession">
            <i class="fas fa-comments"></i>&nbsp;打开对话
          </el-button>
          <div class="pack-download-tip">生成的产物可直接点击下方附件下载</div>
        </div>

        <!-- 业务提醒：跳转到对应功能页 -->
        <div v-if="businessRoute(currentMessage.ref_type)" class="detail-attachments">
          <el-button type="primary" @click="openBusinessPage">
            <i class="fas fa-arrow-right"></i>&nbsp;前往处理
          </el-button>
        </div>

        <!-- 附件列表 -->
        <div v-if="currentMessage.attachments?.length" class="detail-attachments">
          <div class="detail-attachments-title">
            <i class="fas fa-paperclip"></i>
            附件（{{ currentMessage.attachments.length }}）
          </div>
          <div class="attachment-list">
            <div v-for="att in currentMessage.attachments" :key="att.id" class="attachment-item"
              @click="downloadAttachment(att)">
              <i class="fas fa-file attachment-icon"></i>
              <div class="attachment-info">
                <span class="attachment-name">{{ att.filename }}</span>
                <span class="attachment-size">{{ formatSize(att.size) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 管理员操作区 -->
        <div v-if="userStore.is_admin && currentMessage.msg_type === 'feedback'" class="admin-actions">
          <div class="admin-actions-title">管理员操作</div>
          <div class="status-buttons">
            <el-button v-if="currentMessage.status === 'open'" type="primary" @click="updateStatus('processing')">
              标记为处理中
            </el-button>
            <el-button v-if="currentMessage.status !== 'resolved'" type="success" @click="updateStatus('resolved')">
              标记为已完成
            </el-button>
          </div>

          <!-- 回复区 -->
          <div class="reply-area">
            <div class="reply-area-title">回复反馈人</div>
            <el-input v-model="replyContent" type="textarea" :rows="4" placeholder="输入回复内容..." maxlength="2000"
              show-word-limit />
            <el-button type="primary" style="margin-top: 12px" :disabled="!replyContent.trim()" @click="submitReply">
              发送回复
            </el-button>
          </div>
        </div>
      </div>
    </el-drawer>

    <!-- 广播对话框 -->
    <el-dialog v-model="showBroadcastDialog" title="发布系统公告" width="500px" :close-on-click-modal="false">
      <el-form label-width="80px">
        <el-form-item label="标题">
          <el-input v-model="broadcastTitle" placeholder="请输入公告标题" maxlength="100" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="broadcastContent" type="textarea" :rows="6" placeholder="请输入公告内容..." maxlength="2000"
            show-word-limit />
        </el-form-item>
        <el-form-item label="置顶">
          <el-switch v-model="broadcastPinned" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showBroadcastDialog = false">取消</el-button>
        <el-button type="primary" :loading="broadcasting" @click="submitBroadcast">发布</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import HeadLine from '@/components/base/HeadLine.vue'
import { useUserInformationStore } from '@/stores/UserInformation'
import { useMessageStore } from '@/stores/message'
import {
  getMessages,
  markAsRead,
  updateFeedbackStatus,
  replyFeedback,
  getAttachmentUrl,
  broadcast,
  type MessageItem,
  type AttachmentInfo,
} from '@/api/Message'
import { downloadPackJobWithProgress } from '@/utils/packJobDownload'

const router = useRouter()
const userStore = useUserInformationStore()
const messageStore = useMessageStore()

const activeTab = ref('all')
const loading = ref(false)
const messages = ref<MessageItem[]>([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = 20

const drawerVisible = ref(false)
const currentMessage = ref<MessageItem | null>(null)
const replyContent = ref('')
const packDownloading = ref(false)

// 广播相关
const showBroadcastDialog = ref(false)
const broadcastTitle = ref('')
const broadcastContent = ref('')
const broadcastPinned = ref(false)
const broadcasting = ref(false)

// 根据 tab 获取消息类型
function getMsgTypeByTab(tab: string): string | undefined {
  switch (tab) {
    case 'feedback':
      return 'feedback'
    case 'account_apply':
      return 'account_apply'
    case 'announcement':
      return 'announcement'
    case 'agent':
      return 'agent'
    case 'system':
      // 系统提醒聚合：样品到期、点检待办/异常、玻璃审核、知识库、应用商店、ICT、账号安全
      return 'expiry,check,check_ng,sample,glass,knowledge,appstore,ict,security'
    case 'read':
      return undefined
    default:
      return undefined
  }
}

// 加载消息列表
async function loadMessages() {
  loading.value = true
  try {
    const params: any = {
      page: currentPage.value,
      page_size: pageSize,
    }

    const msgType = getMsgTypeByTab(activeTab.value)
    if (msgType) {
      params.msg_type = msgType
    }
    if (activeTab.value === 'read') {
      params.read_only = true
    }

    const res = await getMessages(params)
    messages.value = res.items
    total.value = res.total
  } catch (e) {
    console.error('加载消息失败:', e)
    ElMessage.error('加载消息失败')
  } finally {
    loading.value = false
  }
}

function handleTabChange() {
  currentPage.value = 1
  loadMessages()
}

// 打开消息详情
async function openDetail(msg: MessageItem) {
  currentMessage.value = msg
  drawerVisible.value = true
  replyContent.value = ''

  // 标记为已读
  if (!msg.read_at) {
    try {
      await markAsRead(msg.id)
      msg.read_at = new Date().toISOString()
      messageStore.fetchUnreadCount()
    } catch (e) {
      console.error('标记已读失败:', e)
    }
  }
}

// 更新反馈状态
async function updateStatus(status: 'processing' | 'resolved') {
  if (!currentMessage.value) return
  try {
    await updateFeedbackStatus(currentMessage.value.id, status)
    currentMessage.value.status = status
    ElMessage.success('状态已更新')
  } catch (e) {
    console.error('更新状态失败:', e)
    ElMessage.error('更新状态失败')
  }
}

// 提交回复
async function submitReply() {
  if (!currentMessage.value || !replyContent.value.trim()) return
  try {
    await replyFeedback(currentMessage.value.id, { content: replyContent.value })
    ElMessage.success('回复已发送')
    replyContent.value = ''
  } catch (e) {
    console.error('发送回复失败:', e)
    ElMessage.error('发送回复失败')
  }
}

// 下载附件
async function downloadAttachment(att: AttachmentInfo) {
  try {
    const res = await fetch(getAttachmentUrl(att.id), {
      headers: { Authorization: `Bearer ${userStore.access_token}` },
    })
    if (!res.ok) {
      throw new Error(res.status === 401 ? '登录已过期，请刷新页面后重试' : `下载失败（HTTP ${res.status}）`)
    }
    const blob = await res.blob()
    const blobUrl = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = blobUrl
    a.download = att.filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    // 大文件写入磁盘需要时间，延迟回收
    setTimeout(() => URL.revokeObjectURL(blobUrl), Math.max(10_000, Math.round(blob.size / 1024)))
  } catch (e) {
    console.error('下载附件失败:', e)
    ElMessage.error(e instanceof Error && e.message ? e.message : '下载附件失败')
  }
}

// 跳回 AI 任务对应的会话（ref_type 形如 agent_office / agent_coding）
function openAgentSession() {
  const msg = currentMessage.value
  if (!msg?.ref_id) return
  const agentType = msg.ref_type === 'agent_coding' ? 'coding' : 'office'
  router.push({ path: `/ai/${agentType}`, query: { session: msg.ref_id } })
}

// 业务提醒深链：按 ref_type 跳到对应功能页
function businessRoute(refType?: string | null): string {
  if (!refType) return ''
  if (refType === 'check_digest' || refType === 'check_record') return '/line/check'
  if (refType === 'sample_expiry') return '/line/sample'
  if (refType === 'glass' || refType === 'glass_apply') return '/tower/glass'
  if (refType === 'knowledge') return '/tower/knowledge'
  if (refType === 'appstore') return '/tower/appstore'
  if (refType === 'ict') return '/line/ict'
  return ''
}

function openBusinessPage() {
  const path = businessRoute(currentMessage.value?.ref_type)
  if (!path) return
  drawerVisible.value = false
  router.push(path)
}

// 下载后台打包产物（失败/过期的真实原因由后端信封 message 透出）
async function downloadPackFile() {
  const jobId = currentMessage.value?.ref_id
  if (!jobId || packDownloading.value) return
  packDownloading.value = true
  try {
    await downloadPackJobWithProgress(jobId)
  } finally {
    packDownloading.value = false
  }
}

// 获取图标
function getIcon(type: string): string {
  switch (type) {
    case 'feedback':
      return 'fas fa-comment-dots'
    case 'reply':
      return 'fas fa-reply'
    case 'status_change':
      return 'fas fa-exchange-alt'
    case 'expiry':
      return 'fas fa-exclamation-triangle'
    case 'announcement':
      return 'fas fa-bullhorn'
    case 'account_apply':
      return 'fas fa-user-plus'
    case 'file_pack':
      return 'fas fa-file-archive'
    case 'agent':
      return 'fas fa-robot'
    case 'check':
      return 'fas fa-clipboard-check'
    case 'check_ng':
      return 'fas fa-exclamation-triangle'
    case 'sample':
      return 'fas fa-flask'
    case 'glass':
      return 'fas fa-layer-group'
    case 'knowledge':
      return 'fas fa-book'
    case 'appstore':
      return 'fas fa-store'
    case 'ict':
      return 'fas fa-microchip'
    case 'security':
      return 'fas fa-shield-alt'
    default:
      return 'fas fa-envelope'
  }
}

// 获取状态标签
function getStatusLabel(status: string): string {
  switch (status) {
    case 'open':
      return '待处理'
    case 'processing':
      return '处理中'
    case 'resolved':
      return '已完成'
    case 'pinned':
      return '置顶'
    default:
      return status
  }
}

// 格式化时间
function formatTime(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  return date.toLocaleDateString('zh-CN')
}

// 格式化文件大小
function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// 提交广播
async function submitBroadcast() {
  if (!broadcastTitle.value.trim()) {
    ElMessage.warning('请输入公告标题')
    return
  }
  if (!broadcastContent.value.trim()) {
    ElMessage.warning('请输入公告内容')
    return
  }
  broadcasting.value = true
  try {
    await broadcast({
      title: broadcastTitle.value.trim(),
      content: broadcastContent.value.trim(),
      is_pinned: broadcastPinned.value,
    })
    ElMessage.success('公告已发布')
    showBroadcastDialog.value = false
    broadcastTitle.value = ''
    broadcastContent.value = ''
    broadcastPinned.value = false
    loadMessages()
  } catch (e) {
    console.error('发布公告失败:', e)
    ElMessage.error('发布公告失败')
  } finally {
    broadcasting.value = false
  }
}

onMounted(() => {
  loadMessages()
})
</script>
