<style lang="css" scoped>
/* 页面布局容器 */
.user-layout {
  height: 100vh;
  width: 100vw;
  background: var(--white);
}

.user-main {
  padding: 0;
  background: var(--background-gray);
}

/* 页面根容器 */
.user-page {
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

/* 顶部个人信息大卡片 */
.profile-card {
  width: 100%;
  max-width: 720px;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-8) var(--spacing-6);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-4);
  transition: all var(--transition-normal) var(--ease-in-out);
  position: relative;
  overflow: hidden;
}

.profile-card:hover {
  box-shadow: var(--shadow-lg);
}

/* 卡片顶部装饰条 */
.profile-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary-color), var(--primary-dark));
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

/* 头像区域 */
.avatar-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-3);
}

.avatar-circle {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-full);
  background: rgba(30, 136, 229, 0.08);
  color: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  border: 3px solid var(--primary-light);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.profile-card:hover .avatar-circle {
  background: rgba(30, 136, 229, 0.14);
  transform: scale(1.05);
}

.user-name {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
}

.user-section {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: var(--spacing-1);
}

.user-section i {
  color: var(--primary-color);
  font-size: var(--font-size-xs);
}

.user-role {
  font-size: var(--font-size-xs);
  color: var(--white);
  background: var(--primary-color);
  padding: 2px 10px;
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  gap: var(--spacing-1);
}

.user-role i {
  font-size: 10px;
}

/* 加载状态 */
.loading-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: var(--primary-color);
}

/* 信息列表 */
.info-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  padding-top: var(--spacing-4);
  border-top: 1px solid var(--divider-gray);
}

.info-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3) var(--spacing-4);
  border-radius: var(--radius-md);
  background: var(--background-gray);
  transition: all var(--transition-fast) var(--ease-in-out);
}

.info-item:hover {
  background: var(--primary-light);
}

.info-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background: rgba(30, 136, 229, 0.08);
  color: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-sm);
  flex-shrink: 0;
}

.info-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
}

.info-value {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  font-weight: var(--font-weight-medium);
}

/* 权限标签区域 */
.permission-section {
  width: 100%;
  padding-top: var(--spacing-4);
  border-top: 1px solid var(--divider-gray);
}

.permission-title {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-bottom: var(--spacing-3);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.permission-title i {
  color: var(--primary-color);
}

.permission-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}

.permission-tag {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-xl);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  transition: all var(--transition-fast) var(--ease-in-out);
}

.permission-tag.granted {
  background: rgba(7, 193, 96, 0.1);
  color: var(--success-color);
  border: 1px solid rgba(7, 193, 96, 0.3);
}

.permission-tag.denied {
  background: var(--background-gray);
  color: var(--gray-500);
  border: 1px solid var(--divider-gray);
}

.permission-tag i {
  font-size: 10px;
}

/* 底部操作区 */
.action-area {
  width: 100%;
  max-width: 720px;
  margin-top: var(--spacing-5);
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-3);
}

/* 修改密码对话框提示 */
.pwd-tip {
  margin: 0;
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  line-height: 1.6;
  padding: var(--spacing-2) var(--spacing-3);
  border-left: 3px solid var(--primary-color);
  background: var(--background-gray);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
}

/* 响应式 */
@media (max-width: 768px) {
  .user-page {
    padding: var(--spacing-3);
  }

  .profile-card {
    padding: var(--spacing-6) var(--spacing-4);
  }

  .avatar-circle {
    width: 64px;
    height: 64px;
    font-size: 28px;
  }
}
</style>

<template lang="html">
  <div class="user-layout">
    <el-container style="height: 100%">
      <el-header height="60px">
        <HeadLine title="个人中心" :center="false" />
      </el-header>
      <el-main class="user-main">
        <div class="user-page">
          <div class="profile-card">
            <!-- 头像区域 -->
            <div class="avatar-area" data-tour="user-profile">
                <div class="avatar-circle">
                  <i class="fas fa-user"></i>
                </div>
                <h2 class="user-name">{{ userName() }}</h2>
                <span class="user-section">
                  <i class="fas fa-building"></i>
                  {{ userSection() || '未设置部门' }}
                </span>
                <span class="user-role">
                  <i class="fas fa-shield-halved"></i>
                  {{ userRole() }}
                </span>
              </div>

              <!-- 基本信息 -->
              <div class="info-list" data-tour="user-info">
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-id-badge"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">工号</span>
                    <span class="info-value">{{ userId() || '—' }}</span>
                  </div>
                </div>
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-clock"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">登录时间</span>
                    <span class="info-value">{{ loginTime() }}</span>
                  </div>
                </div>
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-hourglass-half"></i>
                  </div>
                  <div class="info-content">
                    <span class="info-label">凭证有效期至</span>
                    <span class="info-value">{{ tokenExpire() }}</span>
                  </div>
                </div>
              </div>

              <!-- 权限信息 -->
              <div class="permission-section" data-tour="user-permissions">
                <div class="permission-title">
                  <i class="fas fa-key"></i>
                  功能权限
                </div>
                <div class="permission-tags">
                  <span
                    v-for="item in permissionTags()"
                    :key="item.code"
                    class="permission-tag"
                    :class="item.granted ? 'granted' : 'denied'"
                    :title="item.text"
                  >
                    <i :class="item.granted ? 'fas fa-check' : 'fas fa-xmark'"></i>
                    {{ item.name }}<template v-if="item.granted"> · {{ item.text }}</template>
                  </span>
                </div>
              </div>
          </div>

          <!-- 操作区 -->
          <div class="action-area">
            <el-button round @click="goHome">
              <i class="fas fa-house"></i>&nbsp;返回首页
            </el-button>
            <el-button type="primary" round @click="openPwdDialog">
              <i class="fas fa-key"></i>&nbsp;修改密码
            </el-button>
            <el-button type="danger" round @click="handleLogout">
              <i class="fas fa-right-from-bracket"></i>&nbsp;退出登录
            </el-button>
          </div>
        </div>
      </el-main>
    </el-container>

    <!-- 修改密码对话框 -->
    <el-dialog
      v-model="pwdDialogVisible"
      title="修改密码"
      width="420px"
      append-to-body
      @closed="resetPwdForm"
    >
      <el-form ref="pwdFormRef" :model="pwdForm" :rules="pwdRules" label-width="80px">
        <el-form-item label="旧密码" prop="old_password">
          <el-input
            v-model="pwdForm.old_password"
            type="password"
            show-password
            placeholder="请输入当前密码"
          />
        </el-form-item>
        <el-form-item label="新密码" prop="new_password">
          <el-input
            v-model="pwdForm.new_password"
            type="password"
            show-password
            placeholder="最长 20 位，不能与旧密码相同"
          />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirm_password">
          <el-input
            v-model="pwdForm.confirm_password"
            type="password"
            show-password
            placeholder="再次输入新密码"
          />
        </el-form-item>
      </el-form>
      <p class="pwd-tip">
        修改成功后当前会话会被登出，需要用新密码重新登录。
      </p>
      <template #footer>
        <el-button round @click="pwdDialogVisible = false">取消</el-button>
        <el-button type="primary" round :loading="pwdSubmitting" @click="submitPwdChange">
          确认修改
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserInformationStore } from '@/stores/UserInformation'
import { useMessageStore } from '@/stores/message'
import { changeOwnPassword, loginOutSystem } from '@/api/User'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import HeadLine from '@/components/base/HeadLine.vue'
import { MODULES, levelLabel } from '@/constants/permissions'

const router = useRouter()
const UserInformation = useUserInformationStore()
const messageStore = useMessageStore()

// 用户工号
const userId = () => UserInformation.userID
// 用户名
const userName = () => UserInformation.username
// 课别
const userSection = () => UserInformation.section
// 角色：只看 USERGRANT 是否为 admin，不再用"有没有某模块权限"反推
const userRole = () => (UserInformation.is_admin ? '管理员' : '普通用户')

/** 各模块档位标签：管理员视为满档，其余取库里的原值 */
const permissionTags = () => MODULES.map((m) => {
  const level = UserInformation.is_admin ? m.max : UserInformation.level(m.code)
  return {
    code: m.code,
    name: m.name,
    granted: level > 0,
    text: level > 0 ? levelLabel(m.code, level) : '未开通',
  }
})
// 登录时间
const loginTime = () => UserInformation.login_time || '—'
// Token 过期时间
const tokenExpire = () => UserInformation.token_expire || '—'

function goHome() {
  router.push('/home')
}

async function handleLogout() {
  await loginOutSystem().catch(() => {})
  UserInformation.exit()
  messageStore.reset()
  router.push('/')
}

// ---- 修改密码 ----
const pwdDialogVisible = ref(false)
const pwdSubmitting = ref(false)
const pwdFormRef = ref<FormInstance>()
const pwdForm = reactive({
  old_password: '',
  new_password: '',
  confirm_password: '',
})

// 只做格式前置校验，策略与后端一致：不设复杂度要求，但禁止与旧密码相同、不超过列宽
const pwdRules: FormRules = {
  old_password: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
  new_password: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        if (!String(value).trim()) return callback(new Error('新密码不能为空白'))
        if (String(value).length > 20) return callback(new Error('新密码不能超过 20 位'))
        if (String(value) === pwdForm.old_password) {
          return callback(new Error('新密码不能与旧密码相同'))
        }
        callback()
      },
      trigger: 'blur',
    },
  ],
  confirm_password: [
    { required: true, message: '请再次输入新密码', trigger: 'blur' },
    {
      validator: (_rule, value, callback) =>
        String(value) === pwdForm.new_password ? callback() : callback(new Error('两次输入的新密码不一致')),
      trigger: 'blur',
    },
  ],
}

function openPwdDialog() {
  pwdDialogVisible.value = true
}

function resetPwdForm() {
  pwdForm.old_password = ''
  pwdForm.new_password = ''
  pwdForm.confirm_password = ''
  pwdFormRef.value?.clearValidate()
}

async function submitPwdChange() {
  if (!pwdFormRef.value) return
  try {
    await pwdFormRef.value.validate()
  } catch {
    return
  }
  pwdSubmitting.value = true
  try {
    await changeOwnPassword({
      old_password: pwdForm.old_password,
      new_password: pwdForm.new_password,
    })
    pwdDialogVisible.value = false
    ElMessage.success('密码已修改，请使用新密码重新登录')
    // 服务端已作废本机刷新令牌，这里同步清掉本地登录态
    UserInformation.exit()
    messageStore.reset()
    router.push('/')
  } catch (e) {
    const err = e as { message?: string; response?: { data?: { message?: string } } }
    ElMessage.error(err.response?.data?.message || err.message || '密码修改失败')
  } finally {
    pwdSubmitting.value = false
  }
}
</script>
