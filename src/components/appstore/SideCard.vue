<style lang="css" scoped>
.side-container {
    width: auto;
    height: auto;
}

.side-card {
    width: 250px;
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    /* 限制高度内部滚动，与玻璃侧边栏一致 */
    max-height: calc(100vh - 120px);
    display: flex;
    flex-direction: column;
}

.side-card :deep(.el-card__body) {
    flex: 1;
    overflow-y: auto;
}

.side-card :deep(.el-card__body::-webkit-scrollbar) {
    width: 6px;
}

.side-card :deep(.el-card__body::-webkit-scrollbar-thumb) {
    background: var(--divider-gray);
    border-radius: var(--radius-sm);
}

.side-card :deep(.el-card__body::-webkit-scrollbar-track) {
    background: transparent;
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
</style>
<template>
    <div class="side-container">
        <el-card shadow="hover" class="side-card">
            <div class="card-title">
                <i class="fas fa-chart-bar"></i>
                <span>应用商店概览</span>
            </div>
            <div class="stats">
                <div class="stat-item">
                    <span class="stat-label">应用总数</span>
                    <span class="stat-value">{{ appTotal }}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">我上传的应用</span>
                    <span class="stat-value">{{ myTotal }}</span>
                </div>
            </div>
            <div class="card-title">
                <i class="fa-brands fa-bilibili"></i>
                <span>操作区域</span>
            </div>
            <div data-tour="appstore-side-actions">
                <div class="stat-item">
                    <span class="stat-label">上传应用</span>
                    <PermissionButton round :allowed="canUpload()" module="appstore" :level="2" @click="handleUpload">
                        <i class="fas fa-cloud-arrow-up"></i>
                    </PermissionButton>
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
                <span>应用商店选择</span>
            </div>
            <div data-tour="appstore-side-views">
                <el-menu :default-active="activeIndex" @select="handleMenuSelect">
                    <el-menu-item index="all">
                        <template #title>
                            <i class="fas fa-database"></i>
                            <div style="width: 20px;"></div>
                            <span>全部应用</span>
                        </template>
                    </el-menu-item>
                    <el-menu-item index="personal">
                        <template #title>
                            <i class="fas fa-user"></i>
                            <div style="width: 20px;"></div>
                            <span>我上传的应用</span>
                        </template>
                    </el-menu-item>
                </el-menu>
            </div>
        </el-card>
    </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useUserInformationStore } from '@/stores/UserInformation'
import PermissionButton from '@/components/base/PermissionButton.vue'

// 上传应用是应用商店 2 档动作；灰度期 can() 恒为 true
const userStore = useUserInformationStore()
const canUpload = () => userStore.can('appstore', 2)

// 统计数字由父组件随列表请求回填，侧边栏不再单独请求列表接口
defineProps({
    appTotal: { type: Number, default: 0 },
    myTotal: { type: Number, default: 0 },
})

const emit = defineEmits<{
    (e: 'menu-change', index: string): void
    (e: 'upload'): void
    (e: 'refresh'): void
}>()

const activeIndex = ref('all')

// 菜单选择
const handleMenuSelect = (index: string) => {
    activeIndex.value = index
    emit('menu-change', index)
}

// 上传应用
const handleUpload = () => {
    emit('upload')
}

// 刷新数据（列表与统计均由父组件统一刷新）
const handleRefresh = () => {
    emit('refresh')
}
</script>
