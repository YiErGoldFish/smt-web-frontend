<style lang="css" scoped>
/* 应用项：卡片化设计，与知识库文件项风格一致 */
.app-item {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: var(--spacing-4) var(--spacing-5);
    border-radius: var(--radius-lg);
    transition: all var(--transition-normal) var(--ease-in-out);
    background: var(--white);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
    animation: fadeIn var(--transition-normal) var(--ease-out);
    width: 100%;
    box-sizing: border-box;
    gap: var(--spacing-4);
}

.app-item:hover {
    border-color: var(--primary-color);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
}

/* 应用图标：统一尺寸与排版 */
.app-icon {
    width: 48px;
    height: 48px;
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-xl);
    flex-shrink: 0;
    transition: all var(--transition-fast) var(--ease-in-out);
}

.app-item:hover .app-icon {
    transform: scale(1.08);
}

/* 各格式图标配色：低饱和度，与设计系统和谐共存 */
.exe-icon {
    background: rgba(30, 136, 229, 0.08);
    color: var(--primary-color);
}

.apk-icon {
    background: rgba(52, 168, 83, 0.08);
    color: #34a853;
}

.archive-icon {
    background: rgba(0, 0, 0, 0.04);
    color: var(--text-secondary);
}

/* 应用信息文本 */
.app-text {
    flex: 1;
    min-width: 0;
}

.app-title-row {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    margin-bottom: var(--spacing-1);
}

.app-title-row h4 {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* 版本号徽章 */
.version-badge {
    flex-shrink: 0;
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
    color: var(--primary-color);
    background: rgba(30, 136, 229, 0.08);
    border: 1px solid rgba(30, 136, 229, 0.2);
    border-radius: var(--radius-full);
    padding: 1px var(--spacing-2);
    white-space: nowrap;
}

.app-desc {
    font-size: var(--font-size-xs);
    color: var(--gray-500);
    margin-bottom: var(--spacing-1);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.app-meta {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
    flex-wrap: wrap;
}

.app-meta span {
    font-size: var(--font-size-xs);
    color: var(--text-secondary);
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-1);
    white-space: nowrap;
}

.app-meta i {
    font-size: var(--font-size-xs);
    color: var(--gray-500);
}

/* 操作按钮区域 */
.app-operate {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    flex-shrink: 0;
}

.app-operate :deep(.el-button) {
    transition: all var(--transition-fast) var(--ease-in-out);
}

.app-operate :deep(.el-button:hover) {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
}

/* 响应式：小屏幕下隐藏部分元数据 */
@media (max-width: 768px) {
    .app-item {
        padding: var(--spacing-3);
        gap: var(--spacing-3);
    }

    .app-icon {
        width: 40px;
        height: 40px;
        font-size: var(--font-size-lg);
    }

    .app-meta span:nth-child(n+3) {
        display: none;
    }
}
</style>
<template>
    <div class="app-item">
        <div v-if="filetype === 'exe'" class="app-icon exe-icon">
            <i class="fa-brands fa-windows"></i>
        </div>
        <div v-else-if="filetype === 'apk'" class="app-icon apk-icon">
            <i class="fa-brands fa-android"></i>
        </div>
        <div v-else class="app-icon archive-icon">
            <i class="fas fa-file-zipper"></i>
        </div>
        <div class="app-text">
            <div class="app-title-row">
                <h4 :title="name">{{ name }}</h4>
                <span class="version-badge" :title="latest_version_info || '最新版本'">
                    v{{ latest_version }}
                </span>
            </div>
            <p class="app-desc">{{ description || '暂无描述' }}</p>
            <div class="app-meta">
                <span><i class="fas fa-hdd"></i> {{ size }}</span>
                <span><i class="fas fa-code-branch"></i> {{ version_count }} 个版本</span>
                <span><i class="fas fa-download"></i> {{ download_count }} 次下载</span>
                <span><i class="fas fa-user"></i> {{ username || user }}</span>
                <span><i class="fas fa-clock"></i> {{ formatDate(update_time) }}</span>
            </div>
        </div>
        <div class="app-operate">
            <el-button round @click="handleDownload" title="下载最新版本">
                <i class="fa-solid fa-download"></i>
            </el-button>
            <el-button round @click="emit('versions', app_id)" title="版本迭代历史">
                <i class="fas fa-code-branch"></i>
            </el-button>
            <el-button round @click="copyUpdateApi" title="复制检查更新接口（供软件内集成）">
                <i class="fas fa-link"></i>
            </el-button>
            <PermissionButton round v-if="showManage" :allowed="canUpload()" module="appstore" :level="2" @click="emit('new-version', app_id)" title="上传新版本">
                <i class="fas fa-cloud-arrow-up"></i>
            </PermissionButton>
            <el-button round v-if="showManage" @click="handleDelete" title="删除应用">
                <i class="fas fa-trash"></i>
            </el-button>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { downloadApp, deleteApp } from '@/api/AppStore'
import { downloadBlob } from '@/api/request'
import PermissionButton from '@/components/base/PermissionButton.vue'
import { copyToClipboard } from '@/utils/clipboard'
import { useUserInformationStore } from '@/stores/UserInformation'

const props = defineProps({
    app_id: {
        type: Number,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        default: '',
    },
    filetype: {
        type: String,
        required: true,
    },
    latest_version: {
        type: String,
        required: true,
    },
    latest_version_info: {
        type: String,
        default: '',
    },
    size: {
        type: String,
        required: true,
    },
    version_count: {
        type: Number,
        default: 0,
    },
    download_count: {
        type: Number,
        default: 0,
    },
    user: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        default: '',
    },
    update_time: {
        type: String,
        default: '',
    },
    // 是否展示管理操作（当前用户为上传人或管理员）
    showManage: {
        type: Boolean,
        default: false,
    },
})

const emit = defineEmits<{
    (e: 'versions', app_id: number): void
    (e: 'new-version', app_id: number): void
    (e: 'deleted', app_id: number): void
    (e: 'downloaded'): void
}>()

// 上传新版本是应用商店 2 档动作；灰度期 can() 恒为 true
const userStore = useUserInformationStore()
const canUpload = () => userStore.can('appstore', 2)

// 格式化时间
function formatDate(dateStr: string): string {
    if (!dateStr) return '-'
    const date = new Date(dateStr.replace(' ', 'T'))
    return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    })
}

// 提取后端信封 message，兜底为通用文案
function errorMessage(error: unknown, fallback: string): string {
    const err = error as { response?: { data?: { message?: string } }; message?: string }
    return err?.response?.data?.message || err?.message || fallback
}

// 下载最新版本
async function handleDownload() {
    try {
        const response = await downloadApp(props.app_id)
        downloadBlob(response, `${props.name}-v${props.latest_version}.${props.filetype}`)
        ElMessage.success('下载成功')
        emit('downloaded')
    } catch (error) {
        console.error('下载失败:', error)
        ElMessage.error(errorMessage(error, '下载失败'))
    }
}

// 复制检查更新接口地址（开发者软件内集成用，见文档 12.7）
async function copyUpdateApi() {
    const url = `${window.location.origin}${import.meta.env.VITE_API_URL}/appstore/apps/${props.app_id}/latest`
    try {
        await copyToClipboard(url)
        ElMessage.success('检查更新接口已复制，可在软件内请求该地址对比版本号')
    } catch (error) {
        console.error('复制失败:', error)
        ElMessage.warning(`复制失败，请手动复制：${url}`)
    }
}

// 删除应用
async function handleDelete() {
    try {
        await ElMessageBox.confirm(
            `确定要删除应用「${props.name}」及其全部 ${props.version_count} 个版本吗？删除后无法恢复。`,
            '确认删除',
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            },
        )
        await deleteApp(props.app_id)
        ElMessage.success('删除成功')
        emit('deleted', props.app_id)
    } catch (error) {
        if (error !== 'cancel') {
            console.error('删除失败:', error)
            ElMessage.error(errorMessage(error, '删除失败'))
        }
    }
}
</script>
