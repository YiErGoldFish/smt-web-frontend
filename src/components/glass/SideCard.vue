<style lang="css" scoped>
.side-container {
    width: auto;
    height: auto;
}

.side-card {
    width: 250px;
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    /* 侧边内容较多（统计 + 菜单），限制高度内部滚动，避免撑出视口 */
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

/* ===== 储位概览弹窗 ===== */
:deep(.el-dialog) {
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-xl);
    overflow: hidden;
}

:deep(.el-dialog__header) {
    padding: var(--spacing-4) var(--spacing-5) var(--spacing-3);
    margin-right: 0;
    border-bottom: 1px solid var(--divider-gray);
    background: linear-gradient(
        180deg,
        var(--primary-light) 0%,
        var(--white) 100%
    );
}

.dialog-header {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
}

.dialog-header-icon {
    width: 40px;
    height: 40px;
    border-radius: var(--radius-md);
    background: rgba(30, 136, 229, 0.1);
    color: var(--primary-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-base);
    flex-shrink: 0;
}

.dialog-title {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-bold);
    color: var(--text-primary);
}

.dialog-subtitle {
    font-size: var(--font-size-xs);
    color: var(--text-secondary);
    margin-top: var(--spacing-1);
}

:deep(.el-dialog__body) {
    padding: var(--spacing-4) var(--spacing-5);
    max-height: 50vh;
    overflow-y: auto;
}

/* 储位列表（弹窗内） */
.warehouse-list {
    display: flex;
    flex-direction: column;
}

.warehouse-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--spacing-3) var(--spacing-2);
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    font-size: var(--font-size-sm);
    color: var(--text-secondary);
    border-radius: var(--radius-sm);
    transition: all var(--transition-fast) var(--ease-in-out);
}

.warehouse-item:hover {
    background: rgba(30, 136, 229, 0.03);
}

.warehouse-item .storage-name {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-2);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
}

.warehouse-item .storage-name i {
    font-size: var(--font-size-xs);
    color: var(--gray-500);
}

.warehouse-empty {
    font-size: var(--font-size-sm);
    color: var(--gray-500);
    text-align: center;
    padding: var(--spacing-6) 0;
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
                <span>玻璃概览</span>
            </div>
            <div class="stats">
                <div class="stat-item">
                    <span class="stat-label">在库玻璃总数</span>
                    <span class="stat-value">{{ stateCounts['1'] }}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">出库玻璃总数</span>
                    <span class="stat-value">{{ stateCounts['2'] }}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">未入库玻璃数</span>
                    <span class="stat-value">{{ stateCounts['0'] }}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">报废玻璃总数</span>
                    <span class="stat-value">{{ stateCounts['3'] }}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">待审核玻璃数</span>
                    <span class="stat-value">{{ stateCounts['4'] }}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">过审核玻璃数</span>
                    <span class="stat-value">{{ stateCounts['5'] }}</span>
                </div>
            </div>
            <div class="card-title">
                <i class="fa-brands fa-bilibili"></i>
                <span>操作区域</span>
            </div>
            <div data-tour="glass-side-actions">
                <div class="stat-item">
                    <span class="stat-label">登记玻璃</span>
                    <PermissionButton round :allowed="canEdit()" module="glass" :level="2" @click="handleRegister">
                        <i class="fas fa-plus"></i>
                    </PermissionButton>
                </div>
                <div class="stat-item">
                    <span class="stat-label">批量登记</span>
                    <PermissionButton round :allowed="canEdit()" module="glass" :level="2" @click="handleImport">
                        <i class="fa-solid fa-file-import"></i>
                    </PermissionButton>
                </div>
                <div class="stat-item">
                    <span class="stat-label">储位概览</span>
                    <el-button round @click="openWarehouseDialog">
                        <i class="fas fa-warehouse"></i>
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
                <span>玻璃状态选择</span>
            </div>
            <div data-tour="glass-side-views">
                <el-menu :default-active="activeIndex" @select="handleMenuSelect">
                    <el-menu-item index="all">
                        <template #title>
                            <i class="fas fa-database"></i>
                            <div style="width: 20px;"></div>
                            <span>玻璃总览详情</span>
                        </template>
                    </el-menu-item>
                    <el-menu-item index="view">
                        <template #title>
                            <i class="fas fa-user-check"></i>
                            <div style="width: 20px;"></div>
                            <span>玻璃审核详情</span>
                        </template>
                    </el-menu-item>
                    <el-menu-item index="scrap">
                        <template #title>
                            <i class="fas fa-trash"></i>
                            <div style="width: 20px;"></div>
                            <span>玻璃报废详情</span>
                        </template>
                    </el-menu-item>
                </el-menu>
            </div>
        </el-card>

        <!-- 储位概览弹窗 -->
        <el-dialog v-model="warehouseDialogVisible" width="min(420px, 92vw)">
            <template #header>
                <div class="dialog-header">
                    <div class="dialog-header-icon">
                        <i class="fas fa-warehouse"></i>
                    </div>
                    <div>
                        <h3 class="dialog-title">储位概览</h3>
                        <p class="dialog-subtitle">按储位汇总玻璃存放情况（在库 / 总数）</p>
                    </div>
                </div>
            </template>
            <div class="warehouse-list">
                <div v-if="warehouseLoading" class="warehouse-empty">
                    加载中…
                </div>
                <div v-else-if="warehouses.length === 0" class="warehouse-empty">暂无储位信息</div>
                <div v-for="item in warehouses" :key="item.storage" class="warehouse-item">
                    <span class="storage-name"><i class="fas fa-location-dot"></i>{{ item.storage }}</span>
                    <span>{{ item.in_stock }} / {{ item.total }} 在库</span>
                </div>
            </div>
        </el-dialog>
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getGlassStatistics, getGlassWarehouses } from '@/api/Glass'
import type { GlassWarehouse } from '@/types/glass'
import { useUserInformationStore } from '@/stores/UserInformation'
import PermissionButton from '@/components/base/PermissionButton.vue'

// 登记与批量导入是玻璃 2 档动作；灰度期 can() 恒为 true
const userStore = useUserInformationStore()
const canEdit = () => userStore.can('glass', 2)

const emit = defineEmits<{
    (e: 'menu-change', index: string): void
    (e: 'register'): void
    (e: 'import'): void
    (e: 'refresh'): void
}>()

const activeIndex = ref('all')
// 各状态玻璃数量统计（由专用统计接口一次性返回，见 7.5）
const stateCounts = ref<Record<string, number>>({ '0': 0, '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 })
// 储位概览弹窗
const warehouseDialogVisible = ref(false)
const warehouseLoading = ref(false)
const warehouses = ref<GlassWarehouse[]>([])

// 加载各状态数量（专用统计接口，一次请求返回全部状态汇总）
async function loadStats() {
    try {
        const res = await getGlassStatistics()
        for (const item of res.by_state) {
            stateCounts.value[String(item.state)] = item.count
        }
    } catch (error) {
        console.error('加载玻璃统计失败:', error)
    }
}

// 加载储位概览
async function loadWarehouses() {
    warehouseLoading.value = true
    try {
        warehouses.value = await getGlassWarehouses()
    } catch (error) {
        console.error('加载储位信息失败:', error)
        warehouses.value = []
    } finally {
        warehouseLoading.value = false
    }
}

// 打开储位概览弹窗（每次打开时拉取最新数据）
const openWarehouseDialog = () => {
    warehouseDialogVisible.value = true
    loadWarehouses()
}

// 菜单选择
const handleMenuSelect = (index: string) => {
    activeIndex.value = index
    emit('menu-change', index)
}

// 登记玻璃
const handleRegister = () => {
    emit('register')
}

// 批量登记（Excel 导入）
const handleImport = () => {
    emit('import')
}

// 刷新数据
const handleRefresh = () => {
    loadStats()
    if (warehouseDialogVisible.value) {
        loadWarehouses()
    }
    emit('refresh')
}

onMounted(() => {
    loadStats()
})
</script>
