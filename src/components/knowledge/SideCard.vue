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
                <span>知识库概览</span>
            </div>
            <div class="stats">
                <div class="stat-item">
                    <span class="stat-label">我的上传文档数</span>
                    <span class="stat-value">{{ fileCount }}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">最后更新时间</span>
                    <span class="stat-value">{{ formattedLastUpdate }}</span>
                </div>
            </div>
            <div class="card-title">
                <i class="fa-brands fa-bilibili"></i>
                <span>操作区域</span>
            </div>
            <div data-tour="knowledge-side-actions">
                <div class="stat-item">
                    <span class="stat-label">上传知识</span>
                    <PermissionButton round :allowed="canUpload()" module="knowledge" :level="2" @click="handleUpload">
                        <i class="fas fa-upload"></i>
                    </PermissionButton>
                </div>
                <div class="stat-item">
                    <span class="stat-label">创建知识</span>
                    <PermissionButton round :allowed="canUpload()" module="knowledge" :level="2" @click="handleCreate">
                        <i class="fa-solid fa-pen-to-square"></i>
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
                <span>知识库选择</span>
            </div>
            <div data-tour="knowledge-side-views">
                <el-menu :default-active="activeIndex" @select="handleMenuSelect">
                    <el-menu-item index="all">
                        <template #title>
                            <i class="fas fa-database"></i>
                            <div style="width: 20px;"></div>
                            <span>全部知识库</span>
                        </template>
                    </el-menu-item>
                    <el-menu-item index="section">
                        <template #title>
                            <i class="fas fa-users"></i>
                            <div style="width:20px;"></div>
                            <span>本课知识库</span>
                        </template>
                    </el-menu-item>
                    <el-menu-item index="user">
                        <template #title>
                            <i class="fas fa-user"></i>
                            <div style="width: 20px;"></div>
                            <span>个人知识库</span>
                        </template>
                    </el-menu-item>
                </el-menu>
            </div>
        </el-card>
    </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getKnowledgeUsage } from '@/api/Knowledge'
import { ElMessage } from 'element-plus'
import { useUserInformationStore } from '@/stores/UserInformation'
import PermissionButton from '@/components/base/PermissionButton.vue'

// 上传/新建文件夹是知识库 2 档动作；灰度期 can() 恒为 true
const userStore = useUserInformationStore()
const canUpload = () => userStore.can('knowledge', 2)

const props = defineProps({
    // 由父组件从文件列表首条传入（列表按上传时间倒序）
    lastUpdate: {
        type: String,
        default: '',
    },
})

const emit = defineEmits<{
    (e: 'menu-change', index: string): void
    (e: 'upload'): void
    (e: 'create'): void
    (e: 'refresh'): void
}>()

const activeIndex = ref('all')
const fileCount = ref(0)
const loading = ref(false)

// 格式化最后更新时间
const formattedLastUpdate = computed(() => {
    if (!props.lastUpdate) return '-'
    return props.lastUpdate.replace(/:\d{2}$/, '')
})

// 加载使用统计（后端仅返回文件数，旧表无法精确累加空间大小）
async function loadUsage() {
    loading.value = true
    try {
        const res = await getKnowledgeUsage()
        fileCount.value = res.file_count
    } catch (error) {
        console.error('加载使用统计失败:', error)
        ElMessage.error('加载使用统计失败')
    } finally {
        loading.value = false
    }
}

// 菜单选择
const handleMenuSelect = (index: string) => {
    activeIndex.value = index
    emit('menu-change', index)
}

// 上传按钮
const handleUpload = () => {
    emit('upload')
}

// 创建按钮（触发创建 Markdown 知识文档）
const handleCreate = () => {
    emit('create')
}

// 刷新按钮
const handleRefresh = () => {
    loadUsage()
    emit('refresh')
}

onMounted(() => {
    loadUsage()
})
</script>