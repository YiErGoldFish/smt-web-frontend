<style lang="css" scoped>
.login-page {
  height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-4);
  background: linear-gradient(
    75deg,
    var(--gradient-start) 0%,
    var(--gradient-center) 50%,
    var(--gradient-end) 100%
  );
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: var(--white);
  border-radius: var(--radius-xl);
  padding: var(--spacing-8) var(--spacing-6);
  box-shadow: var(--shadow-xl);
  animation: fadeIn 0.5s var(--ease-in-out);
}

.login-header {
  text-align: center;
  margin-bottom: var(--spacing-8);
}

.login-logo {
  width: 200px;
  /* height: 80px; */
  margin-bottom: var(--spacing-3);
  border-radius: var(--radius-lg);
}

.login-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--primary-color);
}

.login-subtitle {
  color: var(--text-secondary);
  margin-top: var(--spacing-1);
  font-size: var(--font-size-sm);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  justify-content: center;
  align-items: center;
}

/* .form-group label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  font-weight: 500;
} */

/* .input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
} */

/* .input-icon {
  position: absolute;
  left: 12px;
  width: var(--icon-sm);
  height: var(--icon-sm);
  z-index: 1;
  opacity: 0.5;
} */

.error-message {
  background: rgba(244, 67, 54, 0.1);
  color: var(--error-color);
  padding: var(--spacing-3);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
}

.error-div {
  height: var(--spacing-3);
}

/* 登录按钮下方的辅助入口 */
.login-links {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: var(--font-size-sm);
}

.link-divider {
  color: var(--border-color);
}

.dialog-tip {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}
</style>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-header">
        <img src="@/assets/ui/logo.png" alt="logo" class="login-logo" />
        <h1 class="login-title">SMT智慧数据面板</h1>
        <p class="login-subtitle">智慧面板，数据全掌控！</p>
      </div>
      <div class="form-group">
        <el-input
          v-model="loginForm.useraccount"
          type="text"
          placeholder="请输入用户名"
          style="width: 300px"
          required
          :prefix-icon="User"
          size="large"
          @keyup.enter="handleLogin"
        />
        <el-input
          v-model="loginForm.password"
          type="password"
          placeholder="请输入密码"
          style="width: 300px"
          required
          show-password
          :prefix-icon="Lock"
          size="large"
          @keyup.enter="handleLogin"
        />

        <div v-if="errorMsg" class="error-message">{{ errorMsg }}</div>
        <div v-else class="error-div"></div>

        <el-button
          type="primary"
          class="btn btn-sucess btn-block"
          @click="handleLogin"
          style="width: 300px"
          size="large"
          :loading="logging"
          >{{ logging ? '登录中…' : '登录' }}</el-button
        >
        <div class="login-links">
          <el-link type="primary" underline="never" @click="openPwdDialog">修改密码</el-link>
          <span class="link-divider">|</span>
          <el-link type="primary" underline="never" @click="openApplyDialog">申请账号</el-link>
        </div>
      </div>
    </div>

    <!-- 登录页自助改密 -->
    <el-dialog
      v-model="pwdDialogVisible"
      title="修改密码"
      width="420px"
      append-to-body
      @closed="resetPwdForm"
    >
      <el-form ref="pwdFormRef" :model="pwdForm" :rules="pwdRules" label-width="90px">
        <el-form-item label="工号" prop="useraccount">
          <el-input v-model="pwdForm.useraccount" placeholder="请输入工号" maxlength="8" />
        </el-form-item>
        <el-form-item label="原密码" prop="old_password">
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
            placeholder="最长 20 位，不能与原密码相同"
          />
        </el-form-item>
        <el-form-item label="确认新密码" prop="confirm_password">
          <el-input
            v-model="pwdForm.confirm_password"
            type="password"
            show-password
            placeholder="再次输入新密码"
          />
        </el-form-item>
      </el-form>
      <p class="dialog-tip">修改成功后，该账号在所有设备上的登录状态都会失效。</p>
      <template #footer>
        <el-button round @click="pwdDialogVisible = false">取消</el-button>
        <el-button type="primary" round :loading="pwdSubmitting" @click="submitPwdChange">
          确认修改
        </el-button>
      </template>
    </el-dialog>

    <!-- 申请账号（申请制） -->
    <el-dialog
      v-model="applyDialogVisible"
      title="申请账号"
      width="460px"
      append-to-body
      @closed="resetApplyForm"
    >
      <el-alert
        type="info"
        :closable="false"
        show-icon
        title="本系统采用申请制，提交后会通知管理员开通，初始密码为工号"
        style="margin-bottom: 16px"
      />
      <el-form ref="applyFormRef" :model="applyForm" :rules="applyRules" label-width="90px">
        <el-form-item label="工号" prop="user_id">
          <el-input v-model="applyForm.user_id" placeholder="请输入工号" maxlength="8" />
        </el-form-item>
        <el-form-item label="姓名" prop="username">
          <el-input v-model="applyForm.username" placeholder="请输入姓名" maxlength="20" />
        </el-form-item>
        <el-form-item label="科别" prop="section">
          <el-input v-model="applyForm.section" placeholder="如：生产科（选填）" maxlength="8" />
        </el-form-item>
        <el-form-item label="申请理由" prop="reason">
          <el-input
            v-model="applyForm.reason"
            type="textarea"
            :rows="3"
            maxlength="200"
            show-word-limit
            placeholder="为什么需要开通账号（选填）"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button round @click="applyDialogVisible = false">取消</el-button>
        <el-button type="primary" round :loading="applySubmitting" @click="submitApply">
          提交申请
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { User, Lock } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import {
  loginInSystem,
  getCurrentUser,
  changePasswordByAccount,
  applyAccount,
} from '@/api/User'
import { useUserInformationStore } from '@/stores/UserInformation'
import type { LoginRequest } from '@/types/user'
const UserInformation = useUserInformationStore()
const errorMsg = ref('')
const loginForm = ref<LoginRequest>({
  useraccount: '',
  password: '',
})
const router = useRouter()
// 是否正在登录，避免回车连按重复提交
const logging = ref(false)
async function handleLogin() {
  errorMsg.value = ''
  if (logging.value) return
  if (!loginForm.value.useraccount || !loginForm.value.password) {
    errorMsg.value = '请输入工号和密码'
    return
  }
  logging.value = true
  try {
    const res = await loginInSystem(loginForm.value)
    if (res.token) {
      // 治本：先把新 token 写入 store，确保随后的 /users/me 请求带上凭据，
      // 消除"登出→重登"后 401→refresh→重试 的竞态往返
      UserInformation.setAccessToken(res.token)
      // 登录成功后拉取完整用户信息，使用后端下发的实际权限
      try {
        const me = await getCurrentUser()
        UserInformation.setUserInformation({
          access_token: res.token,
          username: me.username,
          user_id: me.user_id,
          section: me.section,
          grant: me.grant,
          permissions: me.permissions,
          permission_enforce: me.permission_enforce,
          login_time: me.login_time,
          token_expire: me.token_expire,
        })
      } catch {
        // /users/me 失败才走这里：只能拿登录响应里的原始 grant 兜底。
        // 注意字段名是 userid / usergrant / usersection，与 /users/me 的命名不同。
        // 拿不到档位就按灰度放行处理（permission_enforce=false），页面入口全显示，
        // 后端仍按自己的规则拦截，不会因为一次 /users/me 抖动把人锁在首页。
        UserInformation.setUserInformation({
          access_token: res.token,
          username: res.user.username,
          user_id: res.user.userid,
          section: res.user.usersection,
          grant: res.user.usergrant,
          permissions: null,
          permission_enforce: false,
        })
      }
      router.push('/home')
    }
  } catch (err) {
    console.error('登录失败', err)
    errorMsg.value = err instanceof Error ? err.message : '登录失败，请检查账号密码'
  } finally {
    logging.value = false
  }
}

// ---- 登录页自助改密 ----
const pwdDialogVisible = ref(false)
const pwdSubmitting = ref(false)
const pwdFormRef = ref<FormInstance>()
const pwdForm = reactive({
  useraccount: '',
  old_password: '',
  new_password: '',
  confirm_password: '',
})

// 策略与后端一致：不设复杂度要求，但禁止空白、与原密码相同、超过列宽
const pwdRules: FormRules = {
  useraccount: [{ required: true, message: '请输入工号', trigger: 'blur' }],
  old_password: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
  new_password: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        if (!String(value).trim()) return callback(new Error('新密码不能为空白'))
        if (String(value).length > 20) return callback(new Error('新密码不能超过 20 位'))
        if (String(value) === pwdForm.old_password) {
          return callback(new Error('新密码不能与原密码相同'))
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
        String(value) === pwdForm.new_password
          ? callback()
          : callback(new Error('两次输入的新密码不一致')),
      trigger: 'blur',
    },
  ],
}

function openPwdDialog() {
  // 带上刚才输入的工号，少敲一次
  pwdForm.useraccount = loginForm.value.useraccount
  pwdDialogVisible.value = true
}

function resetPwdForm() {
  pwdForm.useraccount = ''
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
    await changePasswordByAccount({
      useraccount: pwdForm.useraccount.trim(),
      old_password: pwdForm.old_password,
      new_password: pwdForm.new_password,
    })
    pwdDialogVisible.value = false
    ElMessage.success('密码已修改，请使用新密码登录')
    loginForm.value.useraccount = pwdForm.useraccount.trim()
    loginForm.value.password = ''
  } catch (e) {
    const err = e as { message?: string; response?: { data?: { message?: string } } }
    ElMessage.error(err.response?.data?.message || err.message || '密码修改失败')
  } finally {
    pwdSubmitting.value = false
  }
}

// ---- 申请账号（申请制） ----
const applyDialogVisible = ref(false)
const applySubmitting = ref(false)
const applyFormRef = ref<FormInstance>()
const applyForm = reactive({
  user_id: '',
  username: '',
  section: '',
  reason: '',
})

const applyRules: FormRules = {
  user_id: [
    { required: true, message: '请输入工号', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        const v = String(value).trim()
        if (!v) return callback(new Error('工号不能为空'))
        if (v.length > 8) return callback(new Error('工号不能超过 8 位'))
        if (/\s/.test(v)) return callback(new Error('工号不能包含空格'))
        callback()
      },
      trigger: 'blur',
    },
  ],
  username: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    {
      validator: (_rule, value, callback) =>
        String(value).trim() ? callback() : callback(new Error('姓名不能为空')),
      trigger: 'blur',
    },
  ],
  section: [{ max: 8, message: '科别不能超过 8 位', trigger: 'blur' }],
}

function openApplyDialog() {
  // 同样带上刚才输入的工号，避免重复录入
  applyForm.user_id = loginForm.value.useraccount
  applyDialogVisible.value = true
}

function resetApplyForm() {
  applyForm.user_id = ''
  applyForm.username = ''
  applyForm.section = ''
  applyForm.reason = ''
  applyFormRef.value?.clearValidate()
}

async function submitApply() {
  if (!applyFormRef.value) return
  try {
    await applyFormRef.value.validate()
  } catch {
    return
  }
  applySubmitting.value = true
  try {
    await applyAccount({
      user_id: applyForm.user_id.trim(),
      username: applyForm.username.trim(),
      section: applyForm.section.trim() || undefined,
      reason: applyForm.reason.trim() || undefined,
    })
    applyDialogVisible.value = false
    ElMessage.success('申请已提交，请等待管理员开通（初始密码为工号）')
  } catch (e) {
    const err = e as { message?: string; response?: { data?: { message?: string } } }
    ElMessage.error(err.response?.data?.message || err.message || '申请提交失败')
  } finally {
    applySubmitting.value = false
  }
}
</script>
