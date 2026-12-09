<style lang="css" scoped>
.headline {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border-color);
}

.logo {
  width: 100px;
}

.headline-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--primary-color);
}
.headline-left {
  margin-left: 40px;
}
.headline-right {
  margin-right: 40px;
  display: flex;
  align-items: center;
  gap: 16px;
}

/* 顶栏图标按钮 */
.headline-icon {
  position: relative;
  cursor: pointer;
  font-size: 20px;
  color: var(--text-color);
  transition: color 0.2s;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
}

.headline-icon:hover {
  color: var(--primary-color);
  background: var(--el-fill-color-light);
}

.headline-icon.disabled {
  color: var(--el-text-color-disabled);
  cursor: not-allowed;
  opacity: 0.5;
}

.headline-icon.disabled:hover {
  color: var(--el-text-color-disabled);
  background: transparent;
}

/* 消息角标 */
.message-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  font-size: 11px;
  font-weight: 600;
  line-height: 18px;
  text-align: center;
  color: #fff;
  background: var(--el-color-danger);
  border-radius: 10px;
}

/* 头像下拉菜单样式 */
.dropdown-item-with-icon {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dropdown-item-with-icon i {
  width: 16px;
  text-align: center;
}

/* 当前登录用户（头像 + 姓名 + 科别） */
.user-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 8px 4px 4px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.user-chip:hover {
  background: var(--el-fill-color-light);
}

.avatar-wrap {
  position: relative;
  display: flex;
}

.user-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: 140px;
  line-height: 1.2;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-color);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-sub {
  font-size: 12px;
  color: var(--el-text-color-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-caret {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

/* 下拉菜单顶部身份信息 */
.dropdown-user-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px 8px;
}

.dropdown-user-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dropdown-user-name {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-color);
}

.dropdown-user-sub {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

/* 窄屏只保留头像 */
@media (max-width: 900px) {
  .user-meta,
  .user-caret {
    display: none;
  }
}
</style>

<template>
  <div class="headline">
    <div class="headline-left">
      <img class="logo" src="@/assets/ui/logo.png" alt="logo" @click="backHome" />
    </div>
    <div>
      <h1 v-if="center" class="headline-title">
        {{ title }}
      </h1>
    </div>
    <div class="headline-right">
      <!-- 漫游式引导按钮 -->
      <div 
        class="headline-icon" 
        data-tour="headline-help"
        :class="{ disabled: !hasTour }"
        @click="replayTour" 
        :title="hasTour ? '重播漫游式引导' : '当前页面无引导功能'"
      >
        <i class="fas fa-question-circle"></i>
      </div>
      
      <!-- 用户头像下拉菜单（带消息角标） -->
      <el-dropdown placement="bottom" trigger="click">
        <div class="user-chip" data-tour="headline-avatar">
          <div class="avatar-wrap">
            <el-avatar :src="user" :size="32" />
            <span v-if="messageStore.unreadCount > 0" class="message-badge">
              {{ messageStore.unreadCount > 99 ? '99+' : messageStore.unreadCount }}
            </span>
          </div>
          <div class="user-meta">
            <span class="user-name">{{ displayName }}</span>
            <span v-if="UserInformation.section" class="user-sub">{{ UserInformation.section }}</span>
          </div>
          <i class="fas fa-chevron-down user-caret"></i>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <div class="dropdown-user-header">
              <el-avatar :src="user" :size="36" />
              <div class="dropdown-user-info">
                <div class="dropdown-user-name">
                  {{ displayName }}
                  <el-tag v-if="UserInformation.is_admin" size="small" type="danger" effect="plain">管理员</el-tag>
                </div>
                <div class="dropdown-user-sub">
                  工号 {{ UserInformation.userID || '-' }}{{ UserInformation.section ? ' · ' + UserInformation.section : '' }}
                </div>
              </div>
            </div>
            <el-dropdown-item divided @click="goHelp">
              <span class="dropdown-item-with-icon">
                <i class="fas fa-book"></i>
                <span>帮助中心</span>
              </span>
            </el-dropdown-item>
            <el-dropdown-item @click="goAbout">
              <span class="dropdown-item-with-icon">
                <i class="fas fa-info-circle"></i>
                <span>关于系统</span>
              </span>
            </el-dropdown-item>
            <el-dropdown-item divided @click="goUser">
              <span class="dropdown-item-with-icon">
                <i class="fas fa-user"></i>
                <span>个人中心</span>
              </span>
            </el-dropdown-item>
            <el-dropdown-item v-if="UserInformation.is_admin" @click="goGrant">
              <span class="dropdown-item-with-icon">
                <i class="fas fa-user-shield"></i>
                <span>权限分配</span>
              </span>
            </el-dropdown-item>
            <el-dropdown-item @click="goMessages">
              <span class="dropdown-item-with-icon">
                <i class="fas fa-bell"></i>
                <span>消息中心</span>
              </span>
            </el-dropdown-item>
            <el-dropdown-item @click="exit">
              <span class="dropdown-item-with-icon">
                <i class="fas fa-sign-out-alt"></i>
                <span>退出登录</span>
              </span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserInformationStore } from '@/stores/UserInformation'
import { useMessageStore } from '@/stores/message'
import { useTourStore } from '@/stores/tour'
import { toursForRoute } from '@/tours/registry'
import { loginOutSystem } from '@/api/User'
import user from '@/assets/ui/default.png'

const router = useRouter()
const UserInformation = useUserInformationStore()
const messageStore = useMessageStore()
const tourStore = useTourStore()

// 顶栏显示当前登录人：优先姓名，其次工号
const displayName = computed(
  () => UserInformation.username || UserInformation.userID || '未登录',
)

// 检查当前页面是否有引导功能
const hasTour = computed(() => {
  const currentRoute = router.currentRoute.value
  const tours = toursForRoute(currentRoute.name)
  return tours.length > 0
})

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  right: {
    type: String,
    default: 'User',
  },
  center: {
    type: Boolean,
    default: true,
  },
})

function backHome() {
  router.push('/home')
}

async function exit() {
  // 先通知服务端撤销 refresh_token，失败不阻塞本地退出
  await loginOutSystem().catch(() => {})
  messageStore.reset()
  UserInformation.exit()
  router.push('/')
}

function goUser() {
  router.push('/user')
}

function goGrant() {
  router.push('/user/grant')
}

function goMessages() {
  router.push('/messages')
}

function goHelp() {
  router.push('/help')
}

function goAbout() {
  router.push('/about')
}

function replayTour() {
  // 如果当前页面没有引导功能，不执行
  if (!hasTour.value) return
  
  // 弹出模式选择对话框，让用户选择引导模式
  tourStore.showModeDialog = true
}

// 组件挂载时启动轮询
onMounted(() => {
  messageStore.startPolling()
})
</script>
