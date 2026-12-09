<style lang="css" scoped>
.side-container {
    width: auto;
    height: auto;
}

.side-card {
    width: 250px;
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
}

/* 卡片标题：统一视觉重量 */
.card-title {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--spacing-4);
    padding-bottom: var(--spacing-3);
    border-bottom: 2px solid var(--divider-gray);
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
    color: var(--text-primary);
}

.card-title i {
    color: var(--info-color);
    font-size: var(--font-size-lg);
}

/* ===== 统计信息 ===== */
.stats {
    margin-bottom: var(--spacing-5);
}

.stat-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--spacing-3) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    transition: all var(--transition-fast) var(--ease-in-out);
}

.stat-item:hover {
    background: rgba(30, 136, 229, 0.03);
    border-radius: var(--radius-sm);
    padding-left: var(--spacing-2);
    padding-right: var(--spacing-2);
}

.stat-label {
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
}

.stat-value {
    font-weight: var(--font-weight-bold);
    color: var(--info-color);
    text-align: right;
    font-size: var(--font-size-sm);
}

/* 不同严重程度的统计数字用色区分 */
.stat-value.danger {
    color: var(--danger-color, #f44336);
}

.stat-value.warning {
    color: var(--warning-color, #e6a23c);
}

/* ===== 菜单样式 ===== */
:deep(.el-menu) {
    border: none !important;
    background: transparent !important;
}

:deep(.el-menu-item) {
    border-radius: var(--radius-md);
    margin: var(--spacing-1) 0;
    height: 44px;
    line-height: 44px;
    transition: all var(--transition-fast) var(--ease-in-out);
}

:deep(.el-menu-item:hover) {
    background: rgba(30, 136, 229, 0.08) !important;
}

:deep(.el-menu-item.is-active) {
    background: rgba(30, 136, 229, 0.85) !important;
    color: var(--white) !important;
    box-shadow: 0 2px 8px rgba(30, 136, 229, 0.25);
}

:deep(.el-menu-item.is-active i) {
    color: var(--white) !important;
}

/* “本课记录/到期提醒”下的课别输入框 */
.section-input {
    margin: var(--spacing-2) 0 var(--spacing-3);
}

.section-input :deep(.el-input__wrapper) {
    border-radius: var(--radius-md);
    box-shadow: none;
    border: 1px solid var(--divider-gray);
    transition: all var(--transition-normal) var(--ease-in-out);
}

.section-input :deep(.el-input__wrapper:hover) {
    border-color: var(--primary-color);
}

.section-input :deep(.el-input__wrapper.is-focus) {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

/* 无跨课别权限时“全部记录”保持可见但不可用 */
:deep(.el-menu-item.nav-locked) {
    opacity: 0.45;
    cursor: not-allowed;
}
</style>
<template>
    <div class="side-container">
        <el-card shadow="hover" class="side-card">
            <div class="card-title">
                <i class="fas fa-bell"></i>
                <span>到期提醒概览</span>
            </div>
            <div class="stats" data-tour="sample-side-stats">
                <div class="stat-item">
                    <span class="stat-label">已过期</span>
                    <span class="stat-value danger">{{ expiredCount }}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">即将到期</span>
                    <span class="stat-value warning">{{ expiringCount }}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">提醒条目总数</span>
                    <span class="stat-value">{{ expiredCount + expiringCount }}</span>
                </div>
            </div>
            <div class="card-title">
                <i class="fa-brands fa-bilibili"></i>
                <span>操作区域</span>
            </div>
            <div data-tour="sample-side-actions">
                <div class="stat-item">
                    <span class="stat-label">登记点检</span>
                    <PermissionButton round :allowed="canEdit()" module="sample" :level="2" @click="handleRegister">
                        <i class="fas fa-file-circle-plus"></i>
                    </PermissionButton>
                </div>
                <div class="stat-item">
                    <span class="stat-label">批量登记</span>
                    <PermissionButton round :allowed="canEdit()" module="sample" :level="2" @click="emit('import')">
                        <i class="fas fa-file-import"></i>
                    </PermissionButton>
                </div>
                <div class="stat-item">
                    <span class="stat-label">导出数据</span>
                    <el-button round @click="handleExport">
                        <i class="fa-solid fa-download"></i>
                    </el-button>
                </div>
                <div class="stat-item">
                    <span class="stat-label">刷新数据</span>
                    <el-button round @click="handleRefresh">
                        <i class="fa-solid fa-arrow-rotate-right"></i>
                    </el-button>
                </div>
            </div>
            <div class="card-title">
                <i class="fa-solid fa-book"></i>
                <span>数据视图</span>
            </div>
            <div data-tour="sample-side-views">
                <el-menu :key="menuVersion" :default-active="activeIndex" @select="handleMenuSelect">
                    <el-menu-item index="warning">
                        <template #title>
                            <i class="fas fa-bell"></i>
                            <div style="width:20px;"></div>
                            <span>到期提醒</span>
                        </template>
                    </el-menu-item>
                    <el-menu-item index="section">
                        <template #title>
                            <i class="fas fa-users"></i>
                            <div style="width:20px;"></div>
                            <span>本课记录</span>
                        </template>
                    </el-menu-item>
                    <el-menu-item index="all" :class="{ 'nav-locked': !canViewAll }" :title="canViewAll ? undefined : permissionHint('sample', 4)">
                        <template #title>
                            <i class="fas fa-database"></i>
                            <div style="width: 20px;"></div>
                            <span>全部记录</span>
                        </template>
                    </el-menu-item>
                </el-menu>
                <el-input v-if="activeIndex !== 'all'" class="section-input" v-model="sectionInput" size="small"
                    placeholder="指定课别（留空为本课）" clearable @keyup.enter="handleSectionConfirm"
                    @clear="handleSectionConfirm" />
            </div>
        </el-card>
    </div>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ExpiringViewType } from '@/api/Sample'
import { useUserInformationStore } from '@/stores/UserInformation'
import { permissionHint } from '@/constants/permissions'
import { notifyPermissionDenied } from '@/api/request'
import PermissionButton from '@/components/base/PermissionButton.vue'

// 登记与批量导入都是点检维护 2 档动作；灰度期 can() 恒为 true，与后端放行口径一致
const userStore = useUserInformationStore()
const canEdit = () => userStore.can('sample', 2)
// 全部课别与指定他课查询需要 4 档（跨课别查看），与后端 _enforce_cross_section 一致
const canViewAll = computed(() => userStore.can('sample', 4))

const props = defineProps({
    // 由父组件在加载到期提醒汇总后传入
    expiredCount: {
        type: Number,
        default: 0,
    },
    expiringCount: {
        type: Number,
        default: 0,
    },
    // 当前生效视图由父组件持有：请求失败时父组件不会提交，侧栏高亮随之回退
    activeIndex: {
        type: String as () => ExpiringViewType,
        required: true,
    },
    sectionQuery: {
        type: String,
        default: '',
    },
})

const emit = defineEmits<{
    // type 对应后端 6.7 视图类型；section 为 undefined 时后端自动取当前登录用户课别（type=all 时忽略）
    (e: 'view-change', type: ExpiringViewType, section: string | undefined): void
    (e: 'register'): void
    (e: 'import'): void
    (e: 'export'): void
    (e: 'refresh'): void
}>()

const sectionInput = ref(props.sectionQuery)
watch(() => props.sectionQuery, (value) => { sectionInput.value = value })

// 权限不足时 el-menu 仍会先高亮被点条目，用 key 重建回落到父组件的当前视图
const menuVersion = ref(0)

// 菜单选择：切换视图时先按当前课别输入查询
const handleMenuSelect = (index: string) => {
    if (index === 'all' && !canViewAll.value) {
        notifyPermissionDenied(permissionHint('sample', 4))
        menuVersion.value++
        return
    }
    sectionInput.value = ''
    emit('view-change', index as ExpiringViewType, undefined)
}

// 指定课别查询（回车/清空触发）：保持当前视图，仅切换课别
const handleSectionConfirm = () => {
    const target = sectionInput.value.trim()
    const own = (userStore.section || '').trim()
    if (target && target !== own && !canViewAll.value) {
        notifyPermissionDenied(permissionHint('sample', 4))
        sectionInput.value = props.sectionQuery
        return
    }
    emit('view-change', props.activeIndex, target || undefined)
}

// 登记按钮
const handleRegister = () => {
    emit('register')
}

// 导出按钮
const handleExport = () => {
    emit('export')
}

// 刷新按钮
const handleRefresh = () => {
    emit('refresh')
}
</script>
