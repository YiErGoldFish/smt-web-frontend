<style lang="css" scoped>
.grant-layout {
  height: 100vh;
  width: 100vw;
  background: var(--white);
}

.grant-main {
  padding: var(--spacing-5);
  background: var(--background-gray);
  overflow-y: auto;
}

.grant-page {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.card {
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-4) var(--spacing-5);
}

/* 顶部筛选区 */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-3);
}

.filter-title {
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  margin-right: auto;
}

.filter-title i {
  color: var(--primary-color);
}

/* 表格区 */
.grant-table {
  width: 100%;
}

.cell-sub {
  color: var(--text-secondary);
  font-size: var(--font-size-xs);
}

.tag-off {
  color: var(--gray-500);
}

/* 模块权限小标签 */
.mini-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.mini-tag {
  font-size: 11px;
  line-height: 18px;
  padding: 0 6px;
  border-radius: var(--radius-md);
  background: rgba(7, 193, 96, 0.1);
  color: var(--success-color);
  border: 1px solid rgba(7, 193, 96, 0.28);
}

.mini-tag.off {
  background: var(--background-gray);
  color: var(--gray-500);
  border-color: var(--divider-gray);
}

/* 底部分页 */
.foot-bar {
  display: flex;
  justify-content: flex-end;
  padding-top: var(--spacing-3);
}

/* 抽屉表单 */
.drawer-user {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: var(--spacing-3) var(--spacing-4);
  margin-bottom: var(--spacing-4);
  border-radius: var(--radius-md);
  background: var(--background-gray);
}

.drawer-user-id {
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
}

.drawer-user-sub {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
}

/* 新建态的账户信息表单 */
.account-form {
  margin-bottom: var(--spacing-2);
}

.account-form .account-row {
  display: flex;
  gap: var(--spacing-3);
}

.account-form .account-row .el-form-item {
  flex: 1;
}

.tip {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  line-height: 1.6;
  margin: var(--spacing-3) 0;
  padding: var(--spacing-2) var(--spacing-3);
  border-left: 3px solid var(--primary-color);
  background: var(--background-gray);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
}

.tip.warn {
  border-left-color: var(--el-color-warning, #e6a23c);
  background: rgba(230, 162, 60, 0.1);
}

.grant-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  padding: var(--spacing-3) 0;
  border-bottom: 1px solid var(--divider-gray);
}

.grant-row:last-of-type {
  border-bottom: none;
}

.grant-label {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.grant-name {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  font-weight: var(--font-weight-medium);
}

.grant-desc {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
}

.drawer-foot {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-3);
  padding-top: var(--spacing-4);
}

/* 删除确认弹窗的影响清单 */
.impact-group {
  margin-bottom: var(--spacing-4);
}

.impact-title {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  margin-bottom: var(--spacing-2);
}

.impact-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.impact-list li {
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-3);
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  line-height: 24px;
  border-bottom: 1px dashed var(--divider-gray);
}

.impact-list li:last-child {
  border-bottom: none;
}

.impact-list b {
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
}
</style>

<template lang="html">
  <div class="grant-layout">
    <el-container style="height: 100%">
      <el-header height="60px">
        <HeadLine title="权限分配" :center="false" />
      </el-header>
      <el-main class="grant-main">
        <!-- 非管理员不请求接口，直接提示（后端同样有 403 兜底） -->
        <div v-if="!UserInformation.is_admin" class="card">
          <el-empty description="该页面仅管理员可用">
            <el-button type="primary" round @click="goHome">返回首页</el-button>
          </el-empty>
        </div>

        <div v-else class="grant-page">
          <div class="card filter-bar">
            <div class="filter-title">
              <i class="fas fa-user-shield"></i>
              用户权限
            </div>
            <el-input
              v-model="keyword"
              placeholder="工号或姓名"
              clearable
              style="width: 200px"
              @keyup.enter="reload"
              @clear="reload"
            />
            <el-input
              v-model="section"
              placeholder="科别（精确）"
              clearable
              style="width: 150px"
              @keyup.enter="reload"
              @clear="reload"
            />
            <el-button type="primary" @click="reload">
              <i class="fas fa-magnifying-glass"></i>&nbsp;查询
            </el-button>
            <el-button @click="resetFilter">重置</el-button>
            <el-button type="success" plain @click="openCreate">
              <i class="fas fa-user-plus"></i>&nbsp;新建账户
            </el-button>
          </div>

          <div class="card">
            <el-table
              v-loading="loading"
              class="grant-table"
              :data="users"
              row-key="user_id"
              stripe
            >
              <el-table-column prop="user_id" label="工号" width="120" />
              <el-table-column prop="username" label="姓名" width="110">
                <template #default="{ row }">{{ row.username || '—' }}</template>
              </el-table-column>
              <el-table-column prop="section" label="科别" width="100">
                <template #default="{ row }">{{ row.section || '—' }}</template>
              </el-table-column>
              <el-table-column label="管理员" width="90" align="center">
                <template #default="{ row }">
                  <el-tag v-if="row.admin" type="warning" size="small" effect="light">管理员</el-tag>
                  <span v-else class="tag-off">—</span>
                </template>
              </el-table-column>
              <el-table-column label="状态" width="90" align="center">
                <template #default="{ row }">
                  <el-tag v-if="row.disabled" type="danger" size="small" effect="light">已停用</el-tag>
                  <span v-else class="tag-off">正常</span>
                </template>
              </el-table-column>
              <el-table-column label="模块权限" min-width="280">
                <template #default="{ row }">
                  <div class="mini-tags">
                    <span
                      v-for="item in moduleItems(row)"
                      :key="item.key"
                      class="mini-tag"
                      :class="{ off: !item.on }"
                      :title="`${item.name}：${item.levelText}`"
                    >{{ item.label }}</span>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="240" align="right" fixed="right">
                <template #default="{ row }">
                  <!-- 已停用的账户后端不受理权限变更，先把入口置灰，避免白填一次表单 -->
                  <el-button link type="primary" :disabled="row.disabled" @click="openDrawer(row)">
                    编辑权限
                  </el-button>
                  <el-button link type="danger" @click="revoke(row)">吊销令牌</el-button>
                  <!-- 管理员与本人不参与页面停用，后端同样会拒绝 -->
                  <el-button
                    v-if="!row.admin && !row.disabled && row.user_id !== UserInformation.userID"
                    link
                    type="danger"
                    @click="openDisable(row)"
                  >停用</el-button>
                  <el-button
                    v-if="row.disabled"
                    link
                    type="success"
                    @click="enableRow(row)"
                  >启用</el-button>
                </template>
              </el-table-column>
              <template #empty>
                <span class="cell-sub">没有查到用户</span>
              </template>
            </el-table>

            <div class="foot-bar">
              <el-pagination
                v-model:current-page="pageNumber"
                v-model:page-size="pageSize"
                :total="total"
                :page-sizes="[20, 50, 100, 200]"
                layout="total, sizes, prev, pager, next"
                background
                @current-change="loadUsers"
                @size-change="reload"
              />
            </div>
          </div>
        </div>

        <!-- 权限抽屉：编辑态只改档位，新建态建号 + 一次性分配档位 -->
        <el-drawer
          v-model="drawerVisible"
          :title="drawerMode === 'create' ? '新建账户' : '权限设置'"
          size="420px"
        >
          <div v-if="drawerMode === 'edit' && editing" class="drawer-user">
            <span class="drawer-user-id">{{ editing.username || editing.user_id }}</span>
            <span class="drawer-user-sub">
              工号 {{ editing.user_id }}
              <template v-if="editing.section"> · {{ editing.section }}</template>
            </span>
          </div>

          <el-form v-if="drawerMode === 'create'" label-position="top" class="account-form">
            <el-form-item label="工号（同时作为初始密码）" required>
              <el-input v-model="accountForm.user_id" :maxlength="8" placeholder="如 E12345" />
            </el-form-item>
            <div class="account-row">
              <el-form-item label="姓名">
                <el-input v-model="accountForm.username" :maxlength="20" placeholder="留空默认同工号" />
              </el-form-item>
              <el-form-item label="科别">
                <el-input v-model="accountForm.section" :maxlength="8" placeholder="如 ME" />
              </el-form-item>
            </div>
          </el-form>

          <p v-if="drawerMode === 'create'" class="tip">
            初始密码就是工号，请提醒本人登录后立刻到「个人中心」改密码。
            这里建出来的一律是普通账户，管理员身份只能由程序员在数据库设置。
          </p>
          <p v-else class="tip">
            保存后服务端会立即作废对方的刷新令牌，但当前登录会话用的 Access Token 是无状态的，
            最长 30 分钟内仍按旧权限工作，对方重新登录后彻底生效。
            需要对方马上失效请使用列表里的「吊销令牌」。
          </p>
          <p v-if="isEditingSelf" class="tip warn">
            不能修改自己的权限（后端会拒绝整次提交），需要调整本人档位请换另一个管理员账号操作。
          </p>

          <el-form label-position="right" :disabled="isEditingSelf">
            <div class="grant-row">
              <div class="grant-label">
                <span class="grant-name">系统管理员</span>
                <span class="grant-desc">只能由程序员在数据库设置，页面不可授予或吊销</span>
              </div>
              <el-tag size="small" :type="viewAsAdmin ? 'warning' : 'info'" effect="plain">
                {{ viewAsAdmin ? '管理员' : '非管理员' }}
              </el-tag>
            </div>
            <div v-for="module in MODULES" :key="module.code" class="grant-row">
              <div class="grant-label">
                <span class="grant-name">{{ module.name }}</span>
                <span class="grant-desc">{{ module.levels.join(' / ') }}</span>
              </div>
              <el-select v-model="grantForm[module.code]" style="width: 170px">
                <el-option
                  v-for="(label, index) in module.levels"
                  :key="index"
                  :label="`${index} · ${label}`"
                  :value="index"
                />
              </el-select>
            </div>
          </el-form>

          <div class="drawer-foot">
            <el-button round @click="drawerVisible = false">取消</el-button>
            <el-button
              type="primary"
              round
              :loading="saving"
              :disabled="isEditingSelf"
              @click="drawerMode === 'create' ? submitCreate() : saveGrants()"
            >
              {{ drawerMode === 'create' ? '创建' : '保存' }}
            </el-button>
          </div>
        </el-drawer>

        <!-- 停用确认框：先列出这个人在系统里留下的记录，再等 3 秒冷静期 -->
        <el-dialog
          v-model="disableVisible"
          title="停用账户"
          width="520px"
          :close-on-click-modal="false"
        >
          <div v-loading="summaryLoading">
            <div v-if="summary" class="drawer-user">
              <span class="drawer-user-id">{{ summary.username || summary.user_id }}</span>
              <span class="drawer-user-sub">
                工号 {{ summary.user_id }}
                <template v-if="summary.section"> · {{ summary.section }}</template>
              </span>
            </div>

            <p class="tip warn">
              停用不删除任何数据：下面这些记录全部留在系统里，随时可以启用恢复。
              停用后对方无法登录，当前 {{ summary?.active_tokens ?? 0 }} 个登录令牌当场作废；
              已经发出去的 Access Token 是无状态的，最长 30 分钟后彻底失效。
            </p>

            <div v-if="summary" class="impact-group">
              <div class="impact-title">这个人在系统里留下的记录（共 {{ summary.total }} 条）</div>
              <ul v-if="summary.items.length" class="impact-list">
                <li v-for="item in summary.items" :key="item.key">
                  <span>{{ item.label }}</span>
                  <b>{{ item.count }}</b>
                </li>
              </ul>
              <p v-else class="cell-sub">这个账户还没有留下业务记录。</p>
              <p class="cell-sub">
                点检、样品、过站这类是历史留痕，停用了也照样能在各自的页面里查到是谁做的。
              </p>
            </div>

            <p class="tip">
              状态复用在 USERGRANT 列上：停用写入 disabled，启用恢复为普通用户。
              若这个人身上有老系统遗留的角色值（如 ICT、PE），停用会把原值覆盖且无法自动还原，
              原始值已记入后端日志，需要时由程序员在数据库改回。
            </p>
          </div>

          <template #footer>
            <el-button round @click="disableVisible = false">取消</el-button>
            <el-button
              type="danger"
              round
              :loading="disabling"
              :disabled="!canConfirmDisable"
              @click="confirmDisable"
            >
              {{ cooldown > 0 ? `确认停用（${cooldown}）` : '确认停用' }}
            </el-button>
          </template>
        </el-dialog>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import HeadLine from '@/components/base/HeadLine.vue'
import {
  createUser,
  getGrantUsers,
  getUserRecordSummary,
  revokeUserTokens,
  updateUserGrants,
  updateUserStatus,
} from '@/api/User'
import { useUserInformationStore } from '@/stores/UserInformation'
import type { GrantUserItem, RecordSummaryResponse, UpdateUserGrantsRequest } from '@/types/user'
import { MODULES, defaultPermissions, levelLabel, type ModuleCode } from '@/constants/permissions'

const router = useRouter()
const UserInformation = useUserInformationStore()

const loading = ref(false)
const saving = ref(false)
const users = ref<GrantUserItem[]>([])
const total = ref(0)
const pageNumber = ref(1)
const pageSize = ref(50)
const keyword = ref('')
const section = ref('')

const drawerVisible = ref(false)
const drawerMode = ref<'edit' | 'create'>('edit')
const editing = ref<GrantUserItem | null>(null)
/** 后端拒绝管理员改自己的权限，整页表单直接置灰 */
const isEditingSelf = computed(
  () => drawerMode.value === 'edit' && editing.value?.user_id === UserInformation.userID,
)
/** 管理员档位只读展示：编辑态显示本人现状，新建态永远是普通账户 */
const viewAsAdmin = computed(() => drawerMode.value === 'edit' && !!editing.value?.admin)

/** 全量覆盖 9 个模块，与类型里的 UpdateUserGrantsRequest 一一对应 */
const GRANT_KEYS = MODULES.map((m) => m.code)
const grantForm = reactive(
  defaultPermissions() as UpdateUserGrantsRequest,
)
const accountForm = reactive({ user_id: '', username: '', section: '' })

function resetGrantForm(source?: GrantUserItem) {
  const base = defaultPermissions()
  for (const key of GRANT_KEYS) {
    grantForm[key] = source ? source[key] : base[key]
  }
}

function moduleItems(row: GrantUserItem) {
  return MODULES.map((m) => {
    const level = row[m.code as ModuleCode] ?? 0
    const levelText = levelLabel(m.code, level)
    return {
      key: m.code,
      name: m.name,
      levelText,
      on: level > 0,
      label: level > 0 ? `${m.short} · ${levelText}` : `${m.short} · 无`,
    }
  })
}

/** 拦截器把后端信封 message 包在 Error 或 AxiosError.response.data 里，优先透出原文 */
function errText(e: unknown) {
  const anyErr = e as { message?: string; response?: { data?: { message?: string } } }
  return anyErr?.response?.data?.message || anyErr?.message || '操作失败'
}

async function loadUsers() {
  loading.value = true
  try {
    const res = await getGrantUsers({
      page_number: pageNumber.value,
      page_size: pageSize.value,
      keyword: keyword.value.trim() || undefined,
      section: section.value.trim() || undefined,
    })
    users.value = res.items ?? []
    total.value = res.total ?? 0
  } catch (e) {
    ElMessage.error(errText(e))
  } finally {
    loading.value = false
  }
}

function reload() {
  pageNumber.value = 1
  loadUsers()
}

function resetFilter() {
  keyword.value = ''
  section.value = ''
  reload()
}

function openDrawer(row: GrantUserItem) {
  drawerMode.value = 'edit'
  editing.value = row
  resetGrantForm(row)
  drawerVisible.value = true
}

function openCreate() {
  drawerMode.value = 'create'
  editing.value = null
  accountForm.user_id = ''
  accountForm.username = ''
  accountForm.section = ''
  resetGrantForm()
  drawerVisible.value = true
}

async function saveGrants() {
  const target = editing.value
  if (!target || drawerMode.value !== 'edit') return
  saving.value = true
  try {
    await updateUserGrants(target.user_id, { ...grantForm })
    ElMessage.success(`已更新 ${target.username || target.user_id} 的权限`)
    drawerVisible.value = false
    await loadUsers()
  } catch (e) {
    ElMessage.error(errText(e))
  } finally {
    saving.value = false
  }
}

async function submitCreate() {
  const userId = accountForm.user_id.trim()
  // 工号既是 char(8) 主键也是初始密码，先挡住空值和内部空格，省一次往返
  if (!userId || /\s/.test(userId)) {
    ElMessage.warning('工号不能为空，且不能包含空格')
    return
  }
  saving.value = true
  try {
    const item = await createUser({
      user_id: userId,
      username: accountForm.username.trim() || null,
      section: accountForm.section.trim() || null,
      ...grantForm,
    })
    ElMessage.success(`已创建账户 ${item.user_id}，初始密码即工号`)
    drawerVisible.value = false
    await loadUsers()
  } catch (e) {
    ElMessage.error(errText(e))
  } finally {
    saving.value = false
  }
}

async function revoke(row: GrantUserItem) {
  const name = row.username || row.user_id
  try {
    await ElMessageBox.confirm(
      `将作废 ${name}（${row.user_id}）的全部刷新令牌，对方下次请求就需要重新登录。`,
      '吊销令牌',
      { type: 'warning', confirmButtonText: '吊销', cancelButtonText: '取消' },
    )
  } catch {
    return
  }
  try {
    await revokeUserTokens(row.user_id)
    ElMessage.success(`已吊销 ${name} 的令牌`)
  } catch (e) {
    ElMessage.error(errText(e))
  }
}

/** 停用账户：先列出这个人在系统里留下的记录，再等 3 秒冷静期。不删数据，随时可启用 */
const disableVisible = ref(false)
const summaryLoading = ref(false)
const disabling = ref(false)
const summary = ref<RecordSummaryResponse | null>(null)
const cooldown = ref(0)
const COOLDOWN_SECONDS = 3
let cooldownTimer: ReturnType<typeof setInterval> | null = null

/** 倒计时没走完就不让按，防止手滑把正在上班的人挡在系统外 */
const canConfirmDisable = computed(
  () => cooldown.value === 0 && !summaryLoading.value && !!summary.value,
)

function stopCooldown() {
  if (cooldownTimer) {
    clearInterval(cooldownTimer)
    cooldownTimer = null
  }
  cooldown.value = 0
}

function startCooldown() {
  stopCooldown()
  cooldown.value = COOLDOWN_SECONDS
  cooldownTimer = setInterval(() => {
    cooldown.value -= 1
    if (cooldown.value <= 0) stopCooldown()
  }, 1000)
}

async function openDisable(row: GrantUserItem) {
  summary.value = null
  disableVisible.value = true
  summaryLoading.value = true
  // 冷静期从弹窗打开就计时，即使清单还在加载
  startCooldown()
  try {
    summary.value = await getUserRecordSummary(row.user_id)
  } catch (e) {
    ElMessage.error(errText(e))
    disableVisible.value = false
  } finally {
    summaryLoading.value = false
  }
}

async function confirmDisable() {
  const target = summary.value
  if (!target || !canConfirmDisable.value) return
  disabling.value = true
  try {
    const res = await updateUserStatus(target.user_id, { disabled: true })
    ElMessage.success(`已停用 ${res.user_id}，${res.total} 条记录保留在系统里`)
    disableVisible.value = false
    await loadUsers()
  } catch (e) {
    ElMessage.error(errText(e))
  } finally {
    disabling.value = false
  }
}

/** 启用是可逆操作，只走一步确认，不再加倒计时 */
async function enableRow(row: GrantUserItem) {
  const name = row.username || row.user_id
  try {
    await ElMessageBox.confirm(
      `将恢复 ${name}（${row.user_id}）的登录能力。各模块档位没有被改动，启用后即刻生效；`
      + '对方需要重新登录。',
      '启用账户',
      { type: 'info', confirmButtonText: '启用', cancelButtonText: '取消' },
    )
  } catch {
    return
  }
  try {
    await updateUserStatus(row.user_id, { disabled: false })
    ElMessage.success(`已启用 ${name}`)
    await loadUsers()
  } catch (e) {
    ElMessage.error(errText(e))
  }
}

watch(disableVisible, (visible) => {
  if (!visible) stopCooldown()
})

onBeforeUnmount(stopCooldown)

function goHome() {
  router.push('/home')
}

onMounted(() => {
  if (UserInformation.is_admin) loadUsers()
})
</script>
