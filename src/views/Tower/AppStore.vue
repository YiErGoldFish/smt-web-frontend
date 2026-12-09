<style lang="css" scoped>
/* 页面根容器：与知识库页面一致的渐变背景与空间深度 */
.common-layout {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
    background: linear-gradient(
        180deg,
        var(--background-gray) 0%,
        var(--white) 40%,
        var(--background-gray) 100%
    );
    padding: var(--spacing-4);
    box-sizing: border-box;
}

.layout-aside {
    position: relative;
    z-index: 2;
    transition: all var(--transition-normal) var(--ease-in-out);
    overflow: visible;
    background-color: transparent;
}

.layout-aside :deep(.el-card) {
    border-radius: var(--radius-lg) !important;
    background: var(--white) !important;
    box-shadow: var(--shadow-lg);
    border: 1px solid var(--border-color);
    transition: all var(--transition-normal) var(--ease-in-out);
}

.layout-aside :deep(.el-card:hover) {
    box-shadow: var(--shadow-xl);
}

:deep(.el-main) {
    height: max-content;
    padding: 0 var(--spacing-4) 0 0;
    z-index: 1;
}

/* 列表容器：卡片化设计 */
.card-show {
    width: 100%;
    overflow: auto;
    background: var(--white);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    height: calc(90vh - 100px);
    flex: 1;
    padding: var(--spacing-5);
    box-sizing: border-box;
    transition: all var(--transition-normal) var(--ease-in-out);
}

.card-show:hover {
    box-shadow: var(--shadow-lg);
}

.app-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-3);
}

/* 工具栏：检索 + 排序 */
.toolbar {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
    margin-bottom: var(--spacing-4);
    padding-bottom: var(--spacing-4);
    border-bottom: 1px solid var(--divider-gray);
}

.toolbar .search-box {
    flex: 1;
    max-width: 360px;
}

.toolbar .search-box :deep(.el-input__wrapper) {
    border-radius: var(--radius-md);
    box-shadow: none;
    border: 1px solid var(--divider-gray);
    transition: all var(--transition-normal) var(--ease-in-out);
}

.toolbar .search-box :deep(.el-input__wrapper:hover) {
    border-color: var(--primary-color);
}

.toolbar .search-box :deep(.el-input__wrapper.is-focus) {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

.toolbar .sort-area {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    margin-left: auto;
}

.toolbar .sort-area .sort-label {
    font-size: var(--font-size-sm);
    color: var(--text-secondary);
    white-space: nowrap;
}

.toolbar .sort-area :deep(.el-select) {
    width: 140px;
}

.toolbar .sort-area :deep(.el-select .el-input__wrapper) {
    border-radius: var(--radius-md);
    box-shadow: none;
    border: 1px solid var(--divider-gray);
    transition: all var(--transition-normal) var(--ease-in-out);
}

.toolbar .sort-area :deep(.el-select .el-input__wrapper:hover) {
    border-color: var(--primary-color);
}

/* 搜索结果提示 */
.search-hint {
    font-size: var(--font-size-sm);
    color: var(--text-secondary);
    margin-bottom: var(--spacing-3);
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
}

.search-hint .clear-btn {
    font-size: var(--font-size-sm);
    color: var(--primary-color);
    cursor: pointer;
    border: none;
    background: none;
    padding: 0;
    transition: opacity var(--transition-fast) var(--ease-in-out);
}

.search-hint .clear-btn:hover {
    opacity: var(--opacity-hover);
}

/* 空状态 */
.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 400px;
    color: var(--text-secondary);
}

.empty-state i {
    font-size: 4rem;
    margin-bottom: var(--spacing-5);
    color: var(--divider-gray);
    transition: all var(--transition-normal) var(--ease-in-out);
}

.empty-state:hover i {
    color: var(--primary-color);
    transform: scale(1.05);
}

.empty-state p {
    font-size: var(--font-size-lg);
    margin-bottom: var(--spacing-5);
    color: var(--gray-500);
}

/* 加载状态 */
.loading-state {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 300px;
    color: var(--primary-color);
}

/* 分页区域 */
.foot-show {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: var(--spacing-4) 0;
    height: auto;
    margin-top: var(--spacing-4);
    background: var(--white);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
}

:deep(.el-pagination) {
    padding: 0;
}

/* ===== 弹窗：与知识库页面保持一致 ===== */
:deep(.el-dialog) {
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-xl);
    overflow: hidden;
}

:deep(.el-dialog__header) {
    padding: var(--spacing-5) var(--spacing-6) var(--spacing-4);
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
    width: 44px;
    height: 44px;
    border-radius: var(--radius-md);
    background: rgba(30, 136, 229, 0.1);
    color: var(--primary-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-lg);
    flex-shrink: 0;
}

.dialog-title {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-bold);
    color: var(--text-primary);
}

.dialog-subtitle {
    font-size: var(--font-size-xs);
    color: var(--text-secondary);
    margin-top: var(--spacing-1);
}

:deep(.el-dialog__body) {
    padding: var(--spacing-5) var(--spacing-6);
}

/* 表单标签：图标 + 文字 */
.form-label {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-2);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
}

.form-label i {
    color: var(--primary-color);
    font-size: var(--font-size-sm);
}

/* 表单输入框 */
.app-form :deep(.el-input__wrapper),
.app-form :deep(.el-textarea__inner) {
    border-radius: var(--radius-md);
    box-shadow: none;
    border: 1px solid var(--divider-gray);
    transition: all var(--transition-normal) var(--ease-in-out);
}

.app-form :deep(.el-input__wrapper:hover),
.app-form :deep(.el-textarea__inner:hover) {
    border-color: var(--primary-color);
}

.app-form :deep(.el-input__wrapper.is-focus),
.app-form :deep(.el-textarea__inner:focus) {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

/* 拖拽上传区 */
.upload-dragger :deep(.el-upload) {
    width: 100%;
}

.upload-dragger :deep(.el-upload-dragger) {
    width: 100%;
    padding: var(--spacing-6) var(--spacing-4);
    border: 1px dashed var(--divider-gray);
    border-radius: var(--radius-md);
    background: var(--white);
    transition: all var(--transition-normal) var(--ease-in-out);
}

.upload-dragger :deep(.el-upload-dragger:hover) {
    border-color: var(--primary-color);
    background: rgba(30, 136, 229, 0.03);
}

.upload-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-3);
}

.upload-icon-circle {
    width: 56px;
    height: 56px;
    border-radius: var(--radius-full);
    background: rgba(30, 136, 229, 0.08);
    color: var(--primary-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-2xl);
    transition: all var(--transition-normal) var(--ease-in-out);
}

.upload-dragger :deep(.el-upload-dragger:hover) .upload-icon-circle {
    background: rgba(30, 136, 229, 0.14);
    transform: translateY(-2px);
}

.upload-text {
    font-size: var(--font-size-sm);
    color: var(--text-primary);
}

.upload-text em {
    font-style: normal;
    color: var(--primary-color);
}

.upload-tip {
    font-size: var(--font-size-xs);
    color: var(--gray-500);
}

/* 已选文件预览卡片 */
.selected-file {
    margin-top: var(--spacing-4);
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
    padding: var(--spacing-3) var(--spacing-4);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--background-gray);
    animation: fadeIn var(--transition-normal) var(--ease-out);
}

.selected-file .file-icon {
    width: 40px;
    height: 40px;
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-lg);
    flex-shrink: 0;
    background: rgba(30, 136, 229, 0.06);
    color: var(--text-secondary);
}

.selected-file-info {
    flex: 1;
    min-width: 0;
}

.selected-file-info h4 {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.selected-file-info span {
    font-size: var(--font-size-xs);
    color: var(--text-secondary);
}

/* ===== 版本历史时间线 ===== */
.version-timeline {
    display: flex;
    flex-direction: column;
    gap: 0;
    max-height: 55vh;
    overflow-y: auto;
    padding-right: var(--spacing-2);
}

/* 自定义滚动条 */
.version-timeline::-webkit-scrollbar {
    width: 5px;
}

.version-timeline::-webkit-scrollbar-thumb {
    background: var(--divider-gray);
    border-radius: var(--radius-sm);
}

.version-timeline::-webkit-scrollbar-track {
    background: transparent;
}

.version-card {
    position: relative;
    padding: var(--spacing-4) var(--spacing-4) var(--spacing-4) var(--spacing-6);
    border-left: 2px solid var(--border-color);
    transition: all var(--transition-fast) var(--ease-in-out);
    margin-left: var(--spacing-2);
}

.version-card:hover {
    border-left-color: var(--primary-color);
    background: rgba(30, 136, 229, 0.02);
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
}

/* 时间线圆点 */
.version-card::before {
    content: '';
    position: absolute;
    left: -6px;
    top: calc(var(--spacing-4) + 4px);
    width: 10px;
    height: 10px;
    border-radius: var(--radius-full);
    background: var(--white);
    border: 2px solid var(--border-color);
    transition: all var(--transition-fast) var(--ease-in-out);
    z-index: 1;
}

.version-card:hover::before {
    border-color: var(--primary-color);
    background: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.15);
}

/* 最新版本高亮 */
.version-card.is-latest {
    border-left-color: var(--primary-color);
    background: rgba(30, 136, 229, 0.03);
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
}

.version-card.is-latest::before {
    border-color: var(--primary-color);
    background: var(--primary-color);
}

/* 版本头部：版本号 + 标签 + 操作 */
.version-header {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    margin-bottom: var(--spacing-2);
    flex-wrap: wrap;
}

.version-tag {
    flex-shrink: 0;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-bold);
    color: var(--primary-color);
    background: rgba(30, 136, 229, 0.08);
    border: 1px solid rgba(30, 136, 229, 0.2);
    border-radius: var(--radius-full);
    padding: 2px var(--spacing-3);
    white-space: nowrap;
}

.version-latest-badge {
    font-size: var(--font-size-xs);
    color: var(--white);
    background: var(--primary-color);
    border-radius: var(--radius-full);
    padding: 1px var(--spacing-2);
    white-space: nowrap;
}

.version-meta {
    font-size: var(--font-size-xs);
    color: var(--text-secondary);
    margin-left: auto;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
}

.version-meta i {
    font-size: 10px;
    color: var(--gray-500);
}

/* 版本说明内容：多行展示 */
.version-notes {
    font-size: var(--font-size-sm);
    color: var(--text-primary);
    line-height: 1.7;
    white-space: pre-wrap;
    word-break: break-word;
    margin: 0;
    padding: var(--spacing-2) var(--spacing-3);
    background: var(--background-gray);
    border-radius: var(--radius-md);
    border: 1px solid rgba(0, 0, 0, 0.04);
}

.version-notes-empty {
    font-size: var(--font-size-sm);
    color: var(--gray-500);
    font-style: italic;
    padding: var(--spacing-2) var(--spacing-3);
}

/* 版本操作按钮 */
.version-actions {
    display: flex;
    align-items: center;
    gap: var(--spacing-1);
    margin-top: var(--spacing-2);
    justify-content: flex-end;
}

.version-empty {
    text-align: center;
    color: var(--gray-500);
    font-size: var(--font-size-sm);
    padding: var(--spacing-6) 0;
}

/* 弹窗底部按钮区 */
:deep(.el-dialog__footer) {
    padding: var(--spacing-4) var(--spacing-6) var(--spacing-5);
    border-top: 1px solid var(--divider-gray);
}

:deep(.el-dialog__footer .el-button) {
    transition: all var(--transition-fast) var(--ease-in-out);
}

:deep(.el-dialog__footer .el-button:hover) {
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm);
}

/* 上传进度区（与知识库上传弹窗同构） */
.upload-progress {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
    margin-bottom: var(--spacing-3);
}

.upload-progress :deep(.el-progress) {
    flex: 1;
}

.upload-progress .progress-text {
    font-size: var(--font-size-sm);
    color: var(--primary-color);
    font-weight: var(--font-weight-medium);
    white-space: nowrap;
    min-width: 3.5em;
    text-align: right;
}

.upload-mode-tip {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    font-size: var(--font-size-xs);
    color: var(--text-secondary);
    margin-bottom: var(--spacing-3);
}

.upload-mode-tip i {
    color: var(--primary-color);
}

/* 响应式适配 */
@media (max-width: 992px) {
    .common-layout {
        flex-direction: column;
        padding: var(--spacing-3);
    }

    :deep(.el-main) {
        padding: 0 0 var(--spacing-4) 0;
    }

    .layout-aside {
        width: 100% !important;
    }

    .layout-aside :deep(.el-card) {
        width: 100% !important;
    }

    .card-show {
        height: calc(70vh - 80px);
    }
}

@media (max-width: 576px) {
    .common-layout {
        padding: var(--spacing-2);
    }

    .card-show {
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-sm);
        padding: var(--spacing-3);
    }

    .foot-show {
        border-radius: var(--radius-md);
        padding: var(--spacing-3) 0;
    }

    .toolbar {
        flex-direction: column;
        align-items: stretch;
    }

    .toolbar .search-box {
        max-width: 100%;
    }

    .toolbar .sort-area {
        margin-left: 0;
    }
}
</style>

<template>
    <div class="common-layout">
        <el-container>
            <el-main style="height:100%;width: 100%;">
                <div class="card-show" data-tour="appstore-list">
                    <!-- 工具栏：检索 + 排序 -->
                    <div class="toolbar" data-tour="appstore-toolbar">
                        <el-input class="search-box" v-model="searchKeyword" placeholder="搜索应用名称 / 描述 / 上传人…"
                            :prefix-icon="Search" clearable @clear="handleSearchClear" />
                        <div class="sort-area">
                            <span class="sort-label">排序</span>
                            <el-select v-model="sortKey" :teleported="false">
                                <el-option label="最近更新" value="time-desc" />
                                <el-option label="最早上传" value="time-asc" />
                                <el-option label="名称 A-Z" value="name-asc" />
                                <el-option label="下载最多" value="download-desc" />
                            </el-select>
                        </div>
                    </div>
                    <!-- 搜索结果提示 -->
                    <div v-if="searchKeyword && !loading" class="search-hint">
                        <span>搜索“{{ searchKeyword }}”找到 {{ totalCount }} 个结果</span>
                        <button class="clear-btn" @click="handleSearchClear">清除搜索</button>
                    </div>
                    <!-- 加载状态 -->
                    <div v-if="loading" class="loading-state">
                        <el-icon class="is-loading" :size="32">
                            <Loading />
                        </el-icon>
                    </div>
                    <!-- 空状态 -->
                    <div v-else-if="displayedApps.length === 0" class="empty-state">
                        <i class="fas fa-store"></i>
                        <p>{{ searchKeyword ? '未找到匹配的应用' : '应用商店暂无应用' }}</p>
                        <PermissionButton v-if="!searchKeyword" :allowed="canUpload" module="appstore" :level="2" type="primary" @click="openUploadDialog">上传应用</PermissionButton>
                        <el-button v-else @click="handleSearchClear">清除搜索</el-button>
                    </div>
                    <!-- 应用列表 -->
                    <div v-else class="app-list">
                        <AppItem v-for="app in displayedApps" :key="app.app_id" v-bind="app"
                            :showManage="activeIndex === 'personal'" @versions="openHistoryDialog"
                            @new-version="openVersionDialog" @deleted="handleAppDeleted" @downloaded="loadApps" />
                    </div>
                </div>
                <div class="foot-show">
                    <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :total="totalCount"
                        :page-sizes="[50, 100, 200, 300]" layout="total,sizes,prev,pager,next,jumper"
                        @current-change="loadApps" @size-change="handleSizeChange" />
                </div>
            </el-main>
            <el-aside class="layout-aside" width="250px">
                <SideCard :app-total="totals.all" :my-total="totals.personal" @menu-change="handleMenuChange"
                    @upload="openUploadDialog" @refresh="refreshAll" />
            </el-aside>
        </el-container>

        <!-- 上传新应用对话框 -->
        <el-dialog v-model="uploadDialogVisible" width="min(560px, 92vw)" @closed="handleUploadClosed">
            <template #header>
                <div class="dialog-header">
                    <div class="dialog-header-icon">
                        <i class="fas fa-cloud-arrow-up"></i>
                    </div>
                    <div>
                        <h3 class="dialog-title">上传新应用</h3>
                        <p class="dialog-subtitle">仅支持 exe / apk / zip / 7z 格式，上传后作为该应用的第一个版本</p>
                    </div>
                </div>
            </template>
            <el-form class="app-form" ref="uploadFormRef" :model="uploadForm" :rules="uploadRules"
                label-position="top">
                <el-form-item>
                    <template #label>
                        <span class="form-label"><i class="fas fa-file-arrow-up"></i> 选择文件</span>
                    </template>
                    <el-upload v-if="!uploadFile" ref="uploadRef" class="upload-dragger" :auto-upload="false"
                        :show-file-list="false" :on-change="handleFileChange" :limit="1" :on-exceed="handleExceed"
                        accept=".exe,.apk,.zip,.7z" drag>
                        <div class="upload-placeholder">
                            <div class="upload-icon-circle">
                                <i class="fas fa-cloud-arrow-up"></i>
                            </div>
                            <div class="upload-text">
                                将文件拖到此处，或<em>点击选择</em>
                            </div>
                            <div class="upload-tip">仅支持 exe / apk / zip / 7z 格式，单文件最大 2GB</div>
                        </div>
                    </el-upload>
                    <div v-else class="selected-file">
                        <div class="file-icon">
                            <i :class="selectedFileIcon"></i>
                        </div>
                        <div class="selected-file-info">
                            <h4 :title="uploadFile.name">{{ uploadFile.name }}</h4>
                            <span>{{ formatSize(uploadFile.size) }}</span>
                        </div>
                        <el-button round @click="clearSelectedFile" title="移除重选">
                            <i class="fas fa-xmark"></i>
                        </el-button>
                    </div>
                </el-form-item>
                <el-row :gutter="16">
                    <el-col :span="14">
                        <el-form-item prop="name">
                            <template #label>
                                <span class="form-label"><i class="fas fa-cube"></i> 应用名称</span>
                            </template>
                            <el-input v-model="uploadForm.name" placeholder="请输入应用名称" maxlength="30" show-word-limit
                                clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="10">
                        <el-form-item prop="version">
                            <template #label>
                                <span class="form-label"><i class="fas fa-code-branch"></i> 版本号</span>
                            </template>
                            <el-input v-model="uploadForm.version" placeholder="如 1.0.0" clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-form-item prop="version_info">
                    <template #label>
                        <span class="form-label"><i class="fas fa-file-lines"></i> 版本说明</span>
                    </template>
                    <el-input v-model="uploadForm.version_info" type="textarea" :rows="2" placeholder="本次版本的内容说明（可选）"
                        maxlength="500" show-word-limit />
                </el-form-item>
                <el-form-item prop="description">
                    <template #label>
                        <span class="form-label"><i class="fas fa-align-left"></i> 应用描述</span>
                    </template>
                    <el-input v-model="uploadForm.description" type="textarea" :rows="2" placeholder="应用用途简介（可选）"
                        maxlength="200" show-word-limit />
                </el-form-item>
            </el-form>
            <template #footer>
                <!-- 上传进度 -->
                <div v-if="uploading" class="upload-progress">
                    <el-progress :percentage="uploadProgress" :stroke-width="8" />
                    <span class="progress-text">{{ uploadProgressText }}</span>
                </div>
                <div v-if="uploading && useChunkUpload" class="upload-mode-tip">
                    <i class="fas fa-layer-group"></i>大文件分片上传中，请勿关闭页面
                </div>
                <el-button round @click="uploadDialogVisible = false" :disabled="uploading">
                    <i class="fas fa-xmark"></i>&nbsp;取消
                </el-button>
                <el-button type="primary" round :loading="uploading" :disabled="!uploadFile" @click="submitUpload">
                    <i v-if="!uploading" class="fas fa-upload"></i>&nbsp;{{ uploading ? '上传中…' : '确认上传' }}
                </el-button>
            </template>
        </el-dialog>

        <!-- 上传新版本对话框 -->
        <el-dialog v-model="versionDialogVisible" width="min(560px, 92vw)" @closed="handleVersionClosed">
            <template #header>
                <div class="dialog-header">
                    <div class="dialog-header-icon">
                        <i class="fas fa-code-branch"></i>
                    </div>
                    <div>
                        <h3 class="dialog-title">上传新版本</h3>
                        <p class="dialog-subtitle">
                            应用「{{ versionTarget?.name }}」当前最新版本 v{{ versionTarget?.latest_version }}，新版本号必须大于它
                        </p>
                    </div>
                </div>
            </template>
            <el-form class="app-form" ref="versionFormRef" :model="versionForm" :rules="versionRules"
                label-position="top">
                <el-form-item>
                    <template #label>
                        <span class="form-label"><i class="fas fa-file-arrow-up"></i> 选择文件</span>
                    </template>
                    <el-upload v-if="!versionFile" ref="versionUploadRef" class="upload-dragger" :auto-upload="false"
                        :show-file-list="false" :on-change="handleVersionFileChange" :limit="1"
                        :on-exceed="handleVersionExceed" accept=".exe,.apk,.zip,.7z" drag>
                        <div class="upload-placeholder">
                            <div class="upload-icon-circle">
                                <i class="fas fa-code-branch"></i>
                            </div>
                            <div class="upload-text">
                                将文件拖到此处，或<em>点击选择</em>
                            </div>
                            <div class="upload-tip">仅支持 exe / apk / zip / 7z 格式，单文件最大 2GB</div>
                        </div>
                    </el-upload>
                    <div v-else class="selected-file">
                        <div class="file-icon">
                            <i :class="selectedVersionFileIcon"></i>
                        </div>
                        <div class="selected-file-info">
                            <h4 :title="versionFile.name">{{ versionFile.name }}</h4>
                            <span>{{ formatSize(versionFile.size) }}</span>
                        </div>
                        <el-button round @click="clearVersionFile" title="移除重选">
                            <i class="fas fa-xmark"></i>
                        </el-button>
                    </div>
                </el-form-item>
                <el-form-item prop="version">
                    <template #label>
                        <span class="form-label"><i class="fas fa-code-branch"></i> 新版本号</span>
                    </template>
                    <el-input v-model="versionForm.version" placeholder="如 1.1.0，需大于当前最新版本" clearable />
                </el-form-item>
                <el-form-item prop="version_info">
                    <template #label>
                        <span class="form-label"><i class="fas fa-file-lines"></i> 版本说明</span>
                    </template>
                    <el-input v-model="versionForm.version_info" type="textarea" :rows="3" placeholder="本次版本的更新内容（可选）"
                        maxlength="500" show-word-limit />
                </el-form-item>
            </el-form>
            <template #footer>
                <!-- 上传进度 -->
                <div v-if="versionUploading" class="upload-progress">
                    <el-progress :percentage="versionUploadProgress" :stroke-width="8" />
                    <span class="progress-text">{{ versionUploadProgressText }}</span>
                </div>
                <div v-if="versionUploading && useVersionChunkUpload" class="upload-mode-tip">
                    <i class="fas fa-layer-group"></i>大文件分片上传中，请勿关闭页面
                </div>
                <el-button round @click="versionDialogVisible = false" :disabled="versionUploading">
                    <i class="fas fa-xmark"></i>&nbsp;取消
                </el-button>
                <el-button type="primary" round :loading="versionUploading" :disabled="!versionFile"
                    @click="submitVersion">
                    <i v-if="!versionUploading" class="fas fa-upload"></i>&nbsp;{{ versionUploading ? '上传中…' : '确认上传' }}
                </el-button>
            </template>
        </el-dialog>

        <!-- 版本迭代历史对话框 -->
        <el-dialog v-model="historyDialogVisible" width="min(560px, 92vw)">
            <template #header>
                <div class="dialog-header">
                    <div class="dialog-header-icon">
                        <i class="fas fa-clock-rotate-left"></i>
                    </div>
                    <div>
                        <h3 class="dialog-title">版本迭代历史</h3>
                        <p class="dialog-subtitle">应用「{{ historyApp?.name }}」共 {{ historyVersions.length }} 个版本</p>
                    </div>
                </div>
            </template>
            <div v-if="historyLoading" class="loading-state">
                <el-icon class="is-loading" :size="28">
                    <Loading />
                </el-icon>
            </div>
            <div v-else-if="historyVersions.length === 0" class="version-empty">暂无版本记录</div>
            <div v-else class="version-timeline">
                <div v-for="item in historyVersions" :key="item.version_id"
                    class="version-card"
                    :class="{ 'is-latest': historyApp && item.version_id === historyApp.latest_version_id }">
                    <div class="version-header">
                        <span class="version-tag">v{{ item.version }}</span>
                        <span v-if="historyApp && item.version_id === historyApp.latest_version_id" class="version-latest-badge">
                            <i class="fas fa-bolt"></i> 最新
                        </span>
                        <span class="version-meta">
                            <span><i class="fas fa-hdd"></i> {{ item.size }}</span>
                            <span><i class="fas fa-download"></i> {{ item.download_count }}</span>
                            <span><i class="fas fa-user"></i> {{ item.username || item.user }}</span>
                            <span><i class="fas fa-clock"></i> {{ formatDate(item.upload_time) }}</span>
                        </span>
                    </div>
                    <pre v-if="item.version_info" class="version-notes">{{ item.version_info }}</pre>
                    <p v-else class="version-notes-empty">暂无版本说明</p>
                    <div class="version-actions">
                        <el-button round size="small" title="下载该版本" @click="downloadVersion(item)">
                            <i class="fa-solid fa-download"></i>
                        </el-button>
                        <el-button round size="small" title="删除该版本" v-if="historyManageable" @click="deleteVersion(item)">
                            <i class="fas fa-trash"></i>
                        </el-button>
                    </div>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, watch } from 'vue'
import { Loading, Search } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules, UploadInstance, UploadProps, UploadRawFile } from 'element-plus'
import SideCard from '@/components/appstore/SideCard.vue'
import PermissionButton from '@/components/base/PermissionButton.vue'
import AppItem from '@/components/appstore/AppItem.vue'
import {
    getAppList, createApp, createAppVersion, getAppVersions,
    uploadAppChunk, completeAppUpload, uploadAppVersionChunk, completeAppVersionUpload,
    downloadApp, deleteAppVersion, APP_FILE_EXTENSIONS,
} from '@/api/AppStore'
import { downloadBlob } from '@/api/request'
import type { AppInformation, AppVersion } from '@/types/appstore'
import { useUserInformationStore } from '@/stores/UserInformation'

const userStore = useUserInformationStore()
// 上传新应用是应用商店 2 档动作；灰度期 can() 恒为 true
const canUpload = computed(() => userStore.can('appstore', 2))

// 应用列表数据
const appList = ref<AppInformation[]>([])
const totalCount = ref(0)
const currentPage = ref(1)
const pageSize = ref(50)
const loading = ref(false)
// 菜单索引 → 后端 type 视角参数（all/personal）
const activeIndex = ref('all')
// 两个视角的应用总数统计（侧边栏展示，随列表请求回填，避免重复请求）
const totals = ref<{ all: number; personal: number }>({ all: 0, personal: 0 })

// 检索与排序
const searchKeyword = ref('')
const sortKey = ref('time-desc')

// 经过搜索过滤 + 排序后的应用列表
const displayedApps = computed(() => {
    let result = [...appList.value]

    // 搜索过滤（名称 / 描述 / 上传人模糊匹配）
    if (searchKeyword.value.trim()) {
        const keyword = searchKeyword.value.trim().toLowerCase()
        result = result.filter((app) =>
            [app.name, app.description, app.username, app.user]
                .some((field) => (field ?? '').toLowerCase().includes(keyword)),
        )
    }

    // 排序
    switch (sortKey.value) {
        case 'time-desc':
            result.sort((a, b) => b.update_time.localeCompare(a.update_time))
            break
        case 'time-asc':
            result.sort((a, b) => a.upload_time.localeCompare(b.upload_time))
            break
        case 'name-asc':
            result.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
            break
        case 'download-desc':
            result.sort((a, b) => b.download_count - a.download_count)
            break
    }

    return result
})

// 版本号格式校验：x.y.z（各段非负整数）
const VERSION_PATTERN = /^\d+\.\d+\.\d+$/

// 版本号逐段数值比较：a > b 返回 1，a < b 返回 -1，相等返回 0
function compareVersion(a: string, b: string): number {
    const pa = a.split('.').map(Number)
    const pb = b.split('.').map(Number)
    for (let i = 0; i < 3; i++) {
        if ((pa[i] ?? 0) !== (pb[i] ?? 0)) {
            return (pa[i] ?? 0) > (pb[i] ?? 0) ? 1 : -1
        }
    }
    return 0
}

// 格式化文件大小
function formatSize(bytes: number): string {
    if (bytes === 0) return '0 B'
    const units = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`
}

// 格式化时间
function formatDate(dateStr: string): string {
    if (!dateStr) return '-'
    return dateStr.slice(0, 16)
}

// 提取后端信封 message，兜底为通用文案
function errorMessage(error: unknown, fallback: string): string {
    const err = error as { response?: { data?: { message?: string } }; message?: string }
    return err?.response?.data?.message || err?.message || fallback
}

// 按扩展名取图标 class
function fileIconClass(fileName: string): string {
    const ext = fileName.includes('.') ? fileName.split('.').pop()!.toLowerCase() : ''
    const iconMap: Record<string, string> = {
        exe: 'fa-brands fa-windows',
        apk: 'fa-brands fa-android',
        zip: 'fas fa-file-zipper',
        '7z': 'fas fa-file-zipper',
    }
    return iconMap[ext] ?? 'fas fa-file'
}

// 校验选中文件扩展名是否在白名单内
function isAllowedFile(file: File): boolean {
    const ext = file.name.includes('.') ? file.name.split('.').pop()!.toLowerCase() : ''
    if (!APP_FILE_EXTENSIONS.includes(ext)) {
        ElMessage.warning(`仅支持 ${APP_FILE_EXTENSIONS.join(' / ')} 格式的文件`)
        return false
    }
    return true
}

// 加载应用列表
async function loadApps() {
    loading.value = true
    try {
        const res = await getAppList({
            type: activeIndex.value,
            keyword: searchKeyword.value.trim() || undefined,
            page_number: currentPage.value,
            page_size: pageSize.value,
        })
        appList.value = res.items
        totalCount.value = res.total
        // 搜索结果是过滤后的数量，不能拿来覆盖视角总数
        if (!searchKeyword.value.trim() && (activeIndex.value === 'all' || activeIndex.value === 'personal')) {
            totals.value[activeIndex.value] = res.total
        }
    } catch (error) {
        console.error('加载应用列表失败:', error)
        ElMessage.error(errorMessage(error, '加载应用列表失败'))
    } finally {
        loading.value = false
    }
}

// 只取非当前视角的 total（page_size=1），与 loadApps 并发构成完整统计
async function loadInactiveTotal() {
    const other = activeIndex.value === 'all' ? 'personal' : 'all'
    try {
        const res = await getAppList({ type: other, page_number: 1, page_size: 1 })
        totals.value[other] = res.total
    } catch (error) {
        console.error('加载应用统计失败:', error)
    }
}

// 刷新列表 + 另一视角统计（共 2 次请求）
function refreshAll() {
    loadApps()
    loadInactiveTotal()
}

// 菜单切换
function handleMenuChange(index: string) {
    activeIndex.value = index
    currentPage.value = 1
    loadApps()
}

// 分页大小改变
function handleSizeChange() {
    currentPage.value = 1
    loadApps()
}

// 应用删除后刷新（两个视角的总数都会变化）
function handleAppDeleted() {
    refreshAll()
}

// 搜索（服务端按名称/描述/上传人模糊匹配，输入停顿 300ms 自动检索）
let searchTimer: number | undefined
watch(searchKeyword, () => {
    if (searchTimer) window.clearTimeout(searchTimer)
    searchTimer = window.setTimeout(() => {
        currentPage.value = 1
        loadApps()
    }, 300)
})

function handleSearchClear() {
    searchKeyword.value = ''
    currentPage.value = 1
    loadApps()
}

// ===== 上传新应用对话框 =====
const uploadDialogVisible = ref(false)
const uploading = ref(false)
const uploadRef = ref<UploadInstance>()
const uploadFormRef = ref<FormInstance>()
const uploadFile = ref<File | null>(null)
const uploadForm = ref({
    name: '',
    version: '1.0.0',
    version_info: '',
    description: '',
})
const uploadRules: FormRules = {
    name: [
        { required: true, message: '请输入应用名称', trigger: 'blur' },
        { max: 30, message: '应用名称不能超过 30 个字符', trigger: 'blur' },
    ],
    version: [
        { required: true, message: '请输入版本号', trigger: 'blur' },
        { pattern: VERSION_PATTERN, message: '版本号格式须为 x.y.z，如 1.0.0', trigger: 'blur' },
    ],
}

// ===== 上传方案（与知识库对齐：>20MB 分片上传，每片 10MB） =====
const CHUNK_THRESHOLD = 20 * 1024 * 1024
const CHUNK_SIZE = 10 * 1024 * 1024

// 是否走分片上传（>20MB）
const useChunkUpload = computed(() => !!uploadFile.value && uploadFile.value.size > CHUNK_THRESHOLD)

// 上传进度
const uploadProgress = ref(0)
const uploadedChunks = ref(0)
const totalChunks = ref(0)
// 整体上传显示百分比；分片上传显示片数进度
const uploadProgressText = computed(() =>
    useChunkUpload.value && totalChunks.value > 0
        ? `${uploadedChunks.value}/${totalChunks.value} 片`
        : `${uploadProgress.value}%`,
)

const selectedFileIcon = computed(() => {
    if (!uploadFile.value) return 'fas fa-file'
    return fileIconClass(uploadFile.value.name)
})

function openUploadDialog() {
    uploadFile.value = null
    uploadForm.value.name = ''
    uploadForm.value.version = '1.0.0'
    uploadForm.value.version_info = ''
    uploadForm.value.description = ''
    uploadDialogVisible.value = true
}

// 文件选择变化（含格式白名单校验）
const handleFileChange: UploadProps['onChange'] = (uploadFileArg) => {
    const rawFile = uploadFileArg.raw as UploadRawFile | undefined
    if (rawFile && isAllowedFile(rawFile)) {
        uploadFile.value = rawFile
    } else {
        uploadRef.value?.clearFiles()
    }
}

// 超出限制：已有文件时替换为新选文件
const handleExceed: UploadProps['onExceed'] = (files) => {
    uploadRef.value?.clearFiles()
    const file = files[0] as UploadRawFile
    file.uid = Date.now()
    uploadRef.value?.handleStart(file)
}

function clearSelectedFile() {
    uploadRef.value?.clearFiles()
    uploadFile.value = null
}

function handleUploadClosed() {
    uploadRef.value?.clearFiles()
    uploadFile.value = null
    uploadFormRef.value?.resetFields()
    uploadProgress.value = 0
    uploadedChunks.value = 0
    totalChunks.value = 0
}

// 分片上传新应用：每片 10MB 顺序上传（失败自动重试 3 次），全部完成后合并入库
async function uploadAppByChunks(file: File, form: {
    name: string; version: string; version_info?: string; description?: string
}) {
    const fileId = crypto?.randomUUID?.() ??
        `f${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`
    totalChunks.value = Math.ceil(file.size / CHUNK_SIZE)
    uploadedChunks.value = 0
    uploadProgress.value = 0

    for (let i = 0; i < totalChunks.value; i++) {
        const chunk = file.slice(i * CHUNK_SIZE, Math.min((i + 1) * CHUNK_SIZE, file.size))
        let lastError: unknown = null
        for (let attempt = 0; attempt < 3; attempt++) {
            try {
                await uploadAppChunk(chunk, fileId, i, totalChunks.value)
                lastError = null
                break
            } catch (error) {
                lastError = error
            }
        }
        if (lastError) throw lastError
        uploadedChunks.value = i + 1
        uploadProgress.value = Math.round((uploadedChunks.value / totalChunks.value) * 100)
    }

    // 全部分片就绪，合并入库
    await completeAppUpload(fileId, {
        filename: file.name,
        total_chunks: totalChunks.value,
        name: form.name,
        version: form.version,
        version_info: form.version_info,
        description: form.description,
    })
}

// 提交上传新应用（上传人信息由后端从 Token 提取）
async function submitUpload() {
    if (!uploadFile.value) {
        ElMessage.warning('请选择文件')
        return
    }
    if (!uploadFormRef.value) return
    const valid = await uploadFormRef.value.validate().catch(() => false)
    if (!valid) return

    const file = uploadFile.value
    const form = {
        name: uploadForm.value.name.trim(),
        version: uploadForm.value.version.trim(),
        version_info: uploadForm.value.version_info || undefined,
        description: uploadForm.value.description || undefined,
    }

    uploading.value = true
    uploadProgress.value = 0
    try {
        if (file.size > CHUNK_THRESHOLD) {
            // 大文件：分片上传
            await uploadAppByChunks(file, form)
        } else {
            // 小文件：整体上传，用上传进度事件反馈
            await createApp(file, form, (progress) => {
                uploadProgress.value = progress
            })
        }
        ElMessage.success(`应用「${form.name}」v${form.version} 上传成功`)
        uploadDialogVisible.value = false
        refreshAll()
    } catch (error) {
        console.error('上传失败:', error)
        ElMessage.error(errorMessage(error, '上传失败'))
    } finally {
        uploading.value = false
    }
}

// ===== 上传新版本对话框 =====
const versionDialogVisible = ref(false)
const versionUploading = ref(false)
const versionUploadRef = ref<UploadInstance>()
const versionFormRef = ref<FormInstance>()
const versionTarget = ref<AppInformation | null>(null)
const versionFile = ref<File | null>(null)
const versionForm = ref({
    version: '',
    version_info: '',
})
const versionRules: FormRules = {
    version: [
        { required: true, message: '请输入新版本号', trigger: 'blur' },
        { pattern: VERSION_PATTERN, message: '版本号格式须为 x.y.z，如 1.1.0', trigger: 'blur' },
        {
            validator: (_rule, value: string, callback) => {
                if (value && versionTarget.value && compareVersion(value, versionTarget.value.latest_version) <= 0) {
                    callback(new Error(`新版本号必须大于当前最新版本 ${versionTarget.value.latest_version}`))
                } else {
                    callback()
                }
            },
            trigger: 'blur',
        },
    ],
}

const selectedVersionFileIcon = computed(() => {
    if (!versionFile.value) return 'fas fa-file'
    return fileIconClass(versionFile.value.name)
})

function openVersionDialog(appId: number) {
    const app = appList.value.find((item) => item.app_id === appId)
    if (!app) return
    versionTarget.value = app
    versionFile.value = null
    versionForm.value.version = ''
    versionForm.value.version_info = ''
    versionDialogVisible.value = true
}

const handleVersionFileChange: UploadProps['onChange'] = (uploadFileArg) => {
    const rawFile = uploadFileArg.raw as UploadRawFile | undefined
    if (rawFile && isAllowedFile(rawFile)) {
        versionFile.value = rawFile
    } else {
        versionUploadRef.value?.clearFiles()
    }
}

const handleVersionExceed: UploadProps['onExceed'] = (files) => {
    versionUploadRef.value?.clearFiles()
    const file = files[0] as UploadRawFile
    file.uid = Date.now()
    versionUploadRef.value?.handleStart(file)
}

function clearVersionFile() {
    versionUploadRef.value?.clearFiles()
    versionFile.value = null
}

// 是否走分片上传（>20MB）
const useVersionChunkUpload = computed(() => !!versionFile.value && versionFile.value.size > CHUNK_THRESHOLD)

// 新版本上传进度
const versionUploadProgress = ref(0)
const versionUploadedChunks = ref(0)
const versionTotalChunks = ref(0)
// 整体上传显示百分比；分片上传显示片数进度
const versionUploadProgressText = computed(() =>
    useVersionChunkUpload.value && versionTotalChunks.value > 0
        ? `${versionUploadedChunks.value}/${versionTotalChunks.value} 片`
        : `${versionUploadProgress.value}%`,
)

function handleVersionClosed() {
    versionUploadRef.value?.clearFiles()
    versionFile.value = null
    versionFormRef.value?.resetFields()
    versionTarget.value = null
    versionUploadProgress.value = 0
    versionUploadedChunks.value = 0
    versionTotalChunks.value = 0
}

// 分片上传新版本：每片 10MB 顺序上传（失败自动重试 3 次），全部完成后合并入库
async function uploadVersionByChunks(appId: number, file: File, form: {
    version: string; version_info?: string
}) {
    const fileId = crypto?.randomUUID?.() ??
        `f${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`
    versionTotalChunks.value = Math.ceil(file.size / CHUNK_SIZE)
    versionUploadedChunks.value = 0
    versionUploadProgress.value = 0

    for (let i = 0; i < versionTotalChunks.value; i++) {
        const chunk = file.slice(i * CHUNK_SIZE, Math.min((i + 1) * CHUNK_SIZE, file.size))
        let lastError: unknown = null
        for (let attempt = 0; attempt < 3; attempt++) {
            try {
                await uploadAppVersionChunk(appId, chunk, fileId, i, versionTotalChunks.value)
                lastError = null
                break
            } catch (error) {
                lastError = error
            }
        }
        if (lastError) throw lastError
        versionUploadedChunks.value = i + 1
        versionUploadProgress.value = Math.round((versionUploadedChunks.value / versionTotalChunks.value) * 100)
    }

    // 全部分片就绪，合并入库
    await completeAppVersionUpload(appId, fileId, {
        filename: file.name,
        total_chunks: versionTotalChunks.value,
        version: form.version,
        version_info: form.version_info,
    })
}

// 提交上传新版本
async function submitVersion() {
    if (!versionFile.value || !versionTarget.value) {
        ElMessage.warning('请选择文件')
        return
    }
    if (!versionFormRef.value) return
    const valid = await versionFormRef.value.validate().catch(() => false)
    if (!valid) return

    const appId = versionTarget.value.app_id
    const appName = versionTarget.value.name
    const file = versionFile.value
    const form = {
        version: versionForm.value.version.trim(),
        version_info: versionForm.value.version_info || undefined,
    }

    versionUploading.value = true
    versionUploadProgress.value = 0
    try {
        if (file.size > CHUNK_THRESHOLD) {
            // 大文件：分片上传
            await uploadVersionByChunks(appId, file, form)
        } else {
            // 小文件：整体上传，用上传进度事件反馈
            await createAppVersion(appId, file, form, (progress) => {
                versionUploadProgress.value = progress
            })
        }
        ElMessage.success(`应用「${appName}」v${form.version} 上传成功`)
        versionDialogVisible.value = false
        loadApps()
    } catch (error) {
        console.error('上传新版本失败:', error)
        ElMessage.error(errorMessage(error, '上传新版本失败'))
    } finally {
        versionUploading.value = false
    }
}

// ===== 版本迭代历史对话框 =====
const historyDialogVisible = ref(false)
const historyLoading = ref(false)
const historyApp = ref<AppInformation | null>(null)
const historyVersions = ref<AppVersion[]>([])
// 历史弹窗内是否可删除版本（当前为“我上传的”视角即本人应用）
const historyManageable = computed(() => activeIndex.value === 'personal')

async function openHistoryDialog(appId: number) {
    const app = appList.value.find((item) => item.app_id === appId)
    if (!app) return
    historyApp.value = app
    historyVersions.value = []
    historyDialogVisible.value = true
    historyLoading.value = true
    try {
        // 单应用版本数有限，一次取满（上限 500）
        const res = await getAppVersions(appId, { page_number: 1, page_size: 500 })
        historyVersions.value = res.items
    } catch (error) {
        console.error('加载版本历史失败:', error)
        ElMessage.error(errorMessage(error, '加载版本历史失败'))
    } finally {
        historyLoading.value = false
    }
}

// 下载指定版本
async function downloadVersion(item: AppVersion) {
    if (!historyApp.value) return
    try {
        const response = await downloadApp(historyApp.value.app_id, item.version)
        downloadBlob(response, `${historyApp.value.name}-v${item.version}.${historyApp.value.filetype}`)
        ElMessage.success('下载成功')
        loadApps()
    } catch (error) {
        console.error('下载失败:', error)
        ElMessage.error(errorMessage(error, '下载失败'))
    }
}

// 删除指定版本
async function deleteVersion(item: AppVersion) {
    if (!historyApp.value) return
    try {
        await ElMessageBox.confirm(
            `确定要删除 v${item.version} 吗？${item.version_id === historyApp.value.latest_version_id ? '该版本为最新版本，删除后最新版本将回退到上一版本。' : ''}`,
            '确认删除',
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            },
        )
        await deleteAppVersion(historyApp.value.app_id, item.version_id)
        ElMessage.success('删除成功')
        // 刷新历史与列表（删除最后一个版本时应用会整体消失）
        const res = await getAppVersions(historyApp.value.app_id, { page_number: 1, page_size: 500 })
        historyVersions.value = res.items
        refreshAll()
    } catch (error) {
        if (error !== 'cancel') {
            console.error('删除版本失败:', error)
            ElMessage.error(errorMessage(error, '删除版本失败'))
        }
    }
}

onMounted(() => {
    refreshAll()
})
</script>
