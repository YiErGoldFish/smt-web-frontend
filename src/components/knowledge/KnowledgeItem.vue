<style lang="css" scoped>
/* 文件项：卡片化设计，悬停时产生立体上浮效果 */
.file-item {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: var(--spacing-4) var(--spacing-5);
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: all var(--transition-normal) var(--ease-in-out);
    background: var(--white);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
    animation: fadeIn var(--transition-normal) var(--ease-out);
    width: 100%;
    box-sizing: border-box;
    gap: var(--spacing-4);
}

.file-item:hover {
    border-color: var(--primary-color);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
}

/* 文件图标：统一尺寸与排版 */
.file-icon {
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

.file-item:hover .file-icon {
    transform: scale(1.08);
}

/* 各类型文件图标配色：低饱和度，与设计系统主色调和谐共存 */
.xlsx-icon {
    background: rgba(30, 136, 229, 0.06);
    color: var(--text-secondary);
}

.md-icon {
    background: rgba(0, 0, 0, 0.04);
    color: var(--text-secondary);
}

.pdf-icon {
    background: rgba(30, 136, 229, 0.06);
    color: var(--text-secondary);
}

.pptx-icon {
    background: rgba(30, 136, 229, 0.06);
    color: var(--text-secondary);
}

.docx-icon {
    background: rgba(30, 136, 229, 0.06);
    color: var(--text-secondary);
}

.txt-icon {
    background: rgba(0, 0, 0, 0.04);
    color: var(--gray-500);
}

.zip-icon {
    background: rgba(30, 136, 229, 0.06);
    color: var(--text-secondary);
}

.default-icon {
    background: rgba(0, 0, 0, 0.04);
    color: var(--gray-500);
}

/* 文件信息文本 */
.file-text {
    flex: 1;
    min-width: 0;
}

.file-text h4 {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
    margin-bottom: var(--spacing-1);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.file-meta {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
    flex-wrap: wrap;
}

.file-meta span {
    font-size: var(--font-size-xs);
    color: var(--text-secondary);
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-1);
    white-space: nowrap;
}

.file-meta i {
    font-size: var(--font-size-xs);
    color: var(--gray-500);
}

/* 操作按钮区域 */
.file-operate {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    flex-shrink: 0;
}

.file-operate :deep(.el-button) {
    transition: all var(--transition-fast) var(--ease-in-out);
}

.file-operate :deep(.el-button:hover) {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
}

/* 响应式：小屏幕下隐藏部分元数据 */
@media (max-width: 768px) {
    .file-item {
        padding: var(--spacing-3);
        gap: var(--spacing-3);
    }

    .file-icon {
        width: 40px;
        height: 40px;
        font-size: var(--font-size-lg);
    }

    .file-meta span:nth-child(n+3) {
        display: none;
    }
}
</style>
<template>
    <div class="file-item">
        <div v-if="filetype == 'xlsx' || filetype == 'xls'" class="file-icon xlsx-icon">
            <i class="fas fa-file-excel"></i>
        </div>
        <div v-else-if="filetype == 'md'" class="file-icon md-icon">
            <i class="fab fa-markdown"></i>
        </div>
        <div v-else-if="filetype == 'pdf'" class="file-icon pdf-icon">
            <i class="fas fa-file-pdf"></i>
        </div>
        <div v-else-if="filetype == 'ppt' || filetype == 'pptx'" class="file-icon pptx-icon">
            <i class="fas fa-file-powerpoint"></i>
        </div>
        <div v-else-if="filetype == 'doc' || filetype == 'docx'" class="file-icon docx-icon">
            <i class="fas fa-file-word"></i>
        </div>
        <div v-else-if="filetype == 'txt'" class="file-icon txt-icon">
            <i class="fas fa-file-alt"></i>
        </div>
        <div v-else-if="filetype == 'zip' || filetype == '7z'" class="file-icon zip-icon">
            <i class="fas fa-file-archive"></i>
        </div>
        <div v-else class="file-icon default-icon">
            <i class="fas fa-file"></i>
        </div>
        <div class="file-text">
            <h4>{{ filename }}</h4>
            <div class="file-meta">
                <span><i class="fas fa-hdd"></i> {{ size }}</span>
                <span><i class="fas fa-tag"></i> {{ file_class || '未分类' }}</span>
                <span><i class="fas fa-user"></i> {{ username || user }}</span>
                <span><i class="fas fa-clock"></i> {{ formatDate(upload_time) }}</span>
            </div>
        </div>
        <div class="file-operate">
            <el-button round @click="openFile(file_id)" title="打开预览">
                <i class="fa-regular fa-folder-open"></i>
            </el-button>
            <el-button round @click="handleStreamDownload" title="下载文件">
                <i class="fa-solid fa-download"></i>
            </el-button>
            <el-button round v-if="showEdit" @click="editFile(file_id)" title="编辑">
                <i class="fa-regular fa-pen-to-square"></i>
            </el-button>
            <el-button round v-if="showEdit" @click="deleteFile(file_id)" title="删除">
                <i class="fas fa-trash"></i>
            </el-button>
        </div>
    </div>
</template>
<script setup lang="ts">
import { deleteKnowledgeFile } from '@/api/Knowledge'
import { ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps({
    file_id: {
        type: Number,
        required: true,
    },
    filename: {
        type: String,
        required: true,
    },
    filetype: {
        type: String,
        required: true,
    },
    user: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        default: '',
    },
    section: {
        type: String,
        default: '',
    },
    file_class: {
        type: String,
        default: '',
    },
    size: {
        type: String,
        required: true,
    },
    upload_time: {
        type: String,
        default: null,
    },
    showEdit: {
        type: Boolean,
        default: false,
    },
})

const emit = defineEmits<{
    (e: 'deleted', file_id: number): void
    (e: 'refresh'): void
    (e: 'preview', data: { file_id: number; filename: string; filetype: string }): void
    (e: 'stream-download', data: { file_id: number; filename: string }): void
}>()

// 格式化日期
function formatDate(dateStr: string | null): string {
    if (!dateStr) return '-'
    const date = new Date(dateStr)
    return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    })
}

// 打开预览
function openFile(file_id: number) {
    // 触发预览事件，由父组件处理
    emit('preview', {
        file_id,
        filename: props.filename,
        filetype: props.filetype,
    })
}

// 流式下载（带进度UI，零内存占用）
function handleStreamDownload() {
    emit('stream-download', {
        file_id: props.file_id,
        filename: props.filename,
    })
}

// 编辑文件（暂未实现）
async function editFile(file_id: number) {
    ElMessage.info('编辑功能开发中')
}

// 删除文件
async function deleteFile(file_id: number) {
    try {
        await ElMessageBox.confirm('确定要删除此文件吗？删除后无法恢复。', '确认删除', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        })
        await deleteKnowledgeFile(file_id)
        ElMessage.success('删除成功')
        emit('deleted', file_id)
    } catch (error) {
        if (error !== 'cancel') {
            console.error('删除文件失败:', error)
            ElMessage.error('删除文件失败')
        }
    }
}
</script>