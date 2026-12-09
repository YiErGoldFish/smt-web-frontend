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

/* 侧边栏：提升层级，营造浮于主内容之上的效果 */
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

/* 主内容区域 */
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

/* 表格：弱化边框，融入卡片风格 */
.glass-table :deep(th.el-table__cell) {
    background: var(--background-gray) !important;
    color: var(--text-secondary);
    font-weight: var(--font-weight-medium);
}

.glass-table :deep(.el-table__row) {
    transition: background var(--transition-fast) var(--ease-in-out);
}

/* 操作按钮：统一悬停上浮效果 */
.glass-table :deep(.op-btn) {
    transition: all var(--transition-fast) var(--ease-in-out);
}

.glass-table :deep(.op-btn:hover) {
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm);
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
.glass-form :deep(.el-input__wrapper),
.glass-form :deep(.el-input-number) {
    border-radius: var(--radius-md);
}

.glass-form :deep(.el-input__wrapper) {
    box-shadow: none;
    border: 1px solid var(--divider-gray);
    transition: all var(--transition-normal) var(--ease-in-out);
}

.glass-form :deep(.el-input__wrapper:hover) {
    border-color: var(--primary-color);
}

.glass-form :deep(.el-input__wrapper.is-focus) {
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

/* 模板下载提示行 */
.template-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: var(--spacing-3);
    font-size: var(--font-size-xs);
    color: var(--gray-500);
}

.template-row .download-link {
    color: var(--primary-color);
    cursor: pointer;
    border: none;
    background: none;
    padding: 0;
    font-size: var(--font-size-xs);
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-1);
    transition: opacity var(--transition-fast) var(--ease-in-out);
}

.template-row .download-link:hover {
    opacity: var(--opacity-hover);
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
                <div class="card-show" data-tour="glass-table">
                    <!-- 工具栏：检索 + 排序 -->
                    <div class="toolbar" data-tour="glass-toolbar">
                        <el-input class="search-box" v-model="searchKeyword" placeholder="搜索条码 / 机种 / 料号 / 储位…"
                            :prefix-icon="Search" clearable @clear="handleSearchClear" />
                        <div class="sort-area">
                            <span class="sort-label">排序</span>
                            <el-select v-model="sortKey" :teleported="false">
                                <el-option label="入库时间 ↓" value="in-desc" />
                                <el-option label="入库时间 ↑" value="in-asc" />
                                <el-option label="条码 A-Z" value="code-asc" />
                                <el-option label="条码 Z-A" value="code-desc" />
                            </el-select>
                        </div>
                    </div>
                    <!-- 搜索结果提示 -->
                    <div v-if="searchKeyword && !loading" class="search-hint">
                        <span>搜索“{{ searchKeyword }}”找到 {{ displayedRows.length }} 个结果</span>
                        <button class="clear-btn" @click="handleSearchClear">清除搜索</button>
                    </div>
                    <!-- 加载状态 -->
                    <div v-if="loading" class="loading-state">
                        <el-icon class="is-loading" :size="32">
                            <Loading />
                        </el-icon>
                    </div>
                    <!-- 空状态 -->
                    <div v-else-if="displayedRows.length === 0" class="empty-state">
                        <i class="fas fa-box-open"></i>
                        <p>{{ searchKeyword ? '未找到匹配的玻璃记录' : '暂无玻璃记录' }}</p>
                        <PermissionButton :allowed="canEdit" module="glass" :level="2" type="primary" @click="openRegisterDialog">登记玻璃</PermissionButton>
                    </div>
                    <!-- 玻璃列表 -->
                    <el-table v-else class="glass-table" :data="displayedRows" table-layout="auto"
                        style="width: 100%">
                        <el-table-column prop="code_id" label="玻璃条码" min-width="120" show-overflow-tooltip />
                        <el-table-column prop="model" label="机种" min-width="100" show-overflow-tooltip />
                        <el-table-column prop="panel_id" label="料号ID" min-width="100" show-overflow-tooltip />
                        <el-table-column prop="panel_describe" label="料号描述" min-width="110" show-overflow-tooltip />
                        <el-table-column prop="storage" label="储位" width="80" />
                        <el-table-column label="状态" width="90">
                            <template #default="{ row }">
                                <el-tag :type="stateMeta(row.state).tag" size="small" round>
                                    {{ row.state_text || stateMeta(row.state).text }}
                                </el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column label="入库时间" min-width="140">
                            <template #default="{ row }">{{ formatDate(row.in_date) }}</template>
                        </el-table-column>
                        <el-table-column label="出库时间" min-width="140" v-if="activeIndex !== 'view'">
                            <template #default="{ row }">{{ formatDate(row.out_date) }}</template>
                        </el-table-column>
                        <el-table-column label="报废时间" min-width="140" v-if="activeIndex === 'scrap'">
                            <template #default="{ row }">{{ formatDate(row.scrap_date) }}</template>
                        </el-table-column>
                        <el-table-column prop="user_id" label="操作人" width="90" />
                        <el-table-column label="操作" width="130" fixed="right">
                            <template #default="{ row }">
                                <!-- 总览视图：申请 + 报废 -->
                                <PermissionButton v-if="activeIndex === 'all' && canApply(row.state)" :allowed="canEdit" module="glass" :level="2" class="op-btn"
                                    size="small" round title="申请玻璃" @click="applyGlass(row)">
                                    <i class="fas fa-paper-plane"></i>
                                </PermissionButton>
                                <PermissionButton v-if="activeIndex === 'all' && canScrap(row.state)" :allowed="canAudit" module="glass" :level="3" class="op-btn"
                                    type="danger" size="small" round title="报废玻璃" @click="scrapGlass(row)">
                                    <i class="fas fa-trash"></i>
                                </PermissionButton>
                                <!-- 审核视图：通过 / 驳回 -->
                                <PermissionButton v-if="activeIndex === 'view'" :allowed="canAudit" module="glass" :level="3" class="op-btn" type="success" size="small"
                                    round title="审核通过" @click="reviewGlass(row, true)">
                                    <i class="fas fa-circle-check"></i>
                                </PermissionButton>
                                <PermissionButton v-if="activeIndex === 'view'" :allowed="canAudit" module="glass" :level="3" class="op-btn" type="danger" size="small"
                                    round title="审核驳回" @click="reviewGlass(row, false)">
                                    <i class="fas fa-circle-xmark"></i>
                                </PermissionButton>
                                <!-- 报废视图：彻底删除 -->
                                <PermissionButton v-if="activeIndex === 'scrap'" :allowed="canDelete" module="glass" :level="4" class="op-btn" type="danger" size="small"
                                    round title="删除玻璃" @click="removeGlass(row)">
                                    <i class="fas fa-trash"></i>
                                </PermissionButton>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
                <div class="foot-show">
                    <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :total="totalCount"
                        :page-sizes="[50, 100, 200, 300]" layout="total,sizes,prev,pager,next,jumper"
                        @current-change="loadList" @size-change="handleSizeChange" />
                </div>
            </el-main>
            <el-aside class="layout-aside" width="250px">
                <SideCard @menu-change="handleMenuChange" @register="openRegisterDialog" @import="openImportDialog"
                    @refresh="loadList" />
            </el-aside>
        </el-container>

        <!-- 登记对话框 -->
        <el-dialog v-model="registerDialogVisible" width="min(560px, 92vw)" @closed="handleRegisterClosed">
            <template #header>
                <div class="dialog-header">
                    <div class="dialog-header-icon">
                        <i class="fas fa-file-circle-plus"></i>
                    </div>
                    <div>
                        <h3 class="dialog-title">登记玻璃</h3>
                        <p class="dialog-subtitle">数量大于 1 时按“条码-序号”派生多条，登记后可直接选择待入库或在库</p>
                    </div>
                </div>
            </template>
            <el-form class="glass-form" ref="registerFormRef" :model="registerForm" :rules="registerRules"
                label-position="top">
                <el-row :gutter="16">
                    <el-col :span="16">
                        <el-form-item prop="code_id">
                            <template #label>
                                <span class="form-label"><i class="fas fa-barcode"></i> 玻璃条码</span>
                            </template>
                            <el-input v-model="registerForm.code_id" placeholder="请输入玻璃条码（必填，6 位）" maxlength="6"
                                show-word-limit clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item prop="number">
                            <template #label>
                                <span class="form-label"><i class="fas fa-hashtag"></i> 数量</span>
                            </template>
                            <el-input-number v-model="registerForm.number" :min="1" :max="99" style="width: 100%;" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="16">
                    <el-col :span="12">
                        <el-form-item prop="model">
                            <template #label>
                                <span class="form-label"><i class="fas fa-desktop"></i> 机种</span>
                            </template>
                            <el-input v-model="registerForm.model" placeholder="请输入机种（可选）" maxlength="15" clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item prop="panel_id">
                            <template #label>
                                <span class="form-label"><i class="fas fa-tag"></i> 料号ID</span>
                            </template>
                            <el-input v-model="registerForm.panel_id" placeholder="请输入料号ID（可选）" maxlength="15"
                                clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="16">
                    <el-col :span="16">
                        <el-form-item prop="panel_describe">
                            <template #label>
                                <span class="form-label"><i class="fas fa-align-left"></i> 料号描述</span>
                            </template>
                            <el-input v-model="registerForm.panel_describe" placeholder="请输入料号描述（可选）" maxlength="13"
                                clearable />
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item prop="storage">
                            <template #label>
                                <span class="form-label"><i class="fas fa-location-dot"></i> 储位</span>
                            </template>
                            <el-input v-model="registerForm.storage" placeholder="如 A01" maxlength="6" clearable />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="16">
                    <el-col :span="24">
                        <el-form-item prop="state">
                            <template #label>
                                <span class="form-label"><i class="fas fa-circle-half-stroke"></i> 初始状态</span>
                            </template>
                            <el-radio-group v-model="registerForm.state">
                                <el-radio :value="0">待入库</el-radio>
                                <el-radio :value="1">在库</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <template #footer>
                <el-button round @click="registerDialogVisible = false">
                    <i class="fas fa-xmark"></i>&nbsp;取消
                </el-button>
                <el-button type="primary" round :loading="registering" @click="submitRegister">
                    <i v-if="!registering" class="fas fa-check"></i>&nbsp;{{ registering ? '登记中…' : '确认登记' }}
                </el-button>
            </template>
        </el-dialog>

        <!-- 批量登记（Excel 导入）对话框 -->
        <el-dialog v-model="importDialogVisible" width="min(520px, 92vw)" @closed="handleImportClosed">
            <template #header>
                <div class="dialog-header">
                    <div class="dialog-header-icon">
                        <i class="fas fa-file-import"></i>
                    </div>
                    <div>
                        <h3 class="dialog-title">批量登记玻璃</h3>
                        <p class="dialog-subtitle">按模板列顺序解析 Excel，库内已存在的条码自动跳过</p>
                    </div>
                </div>
            </template>
            <el-form class="glass-form" label-position="top">
                <el-form-item>
                    <template #label>
                        <span class="form-label"><i class="fas fa-file-excel"></i> 选择文件</span>
                    </template>
                    <!-- 未选文件：拖拽上传区 -->
                    <el-upload v-if="!importFile" ref="importUploadRef" class="upload-dragger" :auto-upload="false"
                        :show-file-list="false" :on-change="handleImportFileChange" :limit="1"
                        :on-exceed="handleImportExceed" accept=".xlsx,.xls" drag>
                        <div class="upload-placeholder">
                            <div class="upload-icon-circle">
                                <i class="fas fa-file-import"></i>
                            </div>
                            <div class="upload-text">
                                将 Excel 拖到此处，或<em>点击选择</em>
                            </div>
                            <div class="upload-tip">列顺序：玻璃編碼 | 機種 | 面板ID | 面板描述 | 庫位 | 數量</div>
                            <div class="upload-tip">支持 .xlsx / .xls 格式，单文件最大 20MB</div>
                        </div>
                    </el-upload>
                    <!-- 已选文件：预览卡片 -->
                    <div v-else class="selected-file">
                        <div class="file-icon">
                            <i class="fas fa-file-excel"></i>
                        </div>
                        <div class="selected-file-info">
                            <h4 :title="importFile.name">{{ importFile.name }}</h4>
                            <span>{{ formatSize(importFile.size) }}</span>
                        </div>
                        <el-button round @click="clearImportFile" title="移除重选">
                            <i class="fas fa-xmark"></i>
                        </el-button>
                    </div>
                    <div class="template-row">
                        <span>请按导入模板填写，空行自动跳过；操作人取当前登录用户</span>
                        <button class="download-link" @click="handleDownloadTemplate">
                            <i class="fas fa-download"></i> 下载导入模板
                        </button>
                    </div>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button round @click="importDialogVisible = false">
                    <i class="fas fa-xmark"></i>&nbsp;取消
                </el-button>
                <el-button type="primary" round :loading="importing" :disabled="!importFile" @click="submitImport">
                    <i v-if="!importing" class="fas fa-upload"></i>&nbsp;{{ importing ? '导入中…' : '确认导入' }}
                </el-button>
            </template>
        </el-dialog>

        <!-- 申请玻璃详情弹窗 -->
        <el-dialog v-model="applyDialogVisible" width="min(520px, 92vw)">
            <template #header>
                <div class="dialog-header">
                    <div class="dialog-header-icon">
                        <i class="fas fa-paper-plane"></i>
                    </div>
                    <div>
                        <h3 class="dialog-title">申请玻璃</h3>
                        <p class="dialog-subtitle">确认以下玻璃信息无误后提交申请，提交后将转入审核状态</p>
                    </div>
                </div>
            </template>
            <el-descriptions v-if="applyGlassRow" :column="2" border size="default">
                <el-descriptions-item label="玻璃条码">
                    <span style="font-weight: 600;">{{ applyGlassRow.code_id }}</span>
                </el-descriptions-item>
                <el-descriptions-item label="当前状态">
                    <el-tag :type="stateMeta(applyGlassRow.state).tag" size="small" round>
                        {{ applyGlassRow.state_text || stateMeta(applyGlassRow.state).text }}
                    </el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="机种">{{ applyGlassRow.model || '-' }}</el-descriptions-item>
                <el-descriptions-item label="料号ID">{{ applyGlassRow.panel_id || '-' }}</el-descriptions-item>
                <el-descriptions-item label="料号描述" :span="2">{{ applyGlassRow.panel_describe || '-' }}</el-descriptions-item>
                <el-descriptions-item label="储位">{{ applyGlassRow.storage || '-' }}</el-descriptions-item>
                <el-descriptions-item label="操作人">{{ applyGlassRow.user_id || '-' }}</el-descriptions-item>
                <el-descriptions-item label="入库时间" :span="2">{{ formatDate(applyGlassRow.in_date) }}</el-descriptions-item>
            </el-descriptions>
            <template #footer>
                <el-button round @click="applyDialogVisible = false">
                    <i class="fas fa-xmark"></i>&nbsp;取消
                </el-button>
                <el-button type="primary" round :loading="applying" @click="confirmApply">
                    <i v-if="!applying" class="fas fa-paper-plane"></i>&nbsp;{{ applying ? '提交中…' : '确认申请' }}
                </el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { Loading, Search } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules, UploadInstance, UploadProps, UploadRawFile } from 'element-plus'
import SideCard from '@/components/glass/SideCard.vue'
import PermissionButton from '@/components/base/PermissionButton.vue'
import {
    getGlassList, createGlass, transitionGlass, deleteGlass,
    importGlasses, downloadGlassTemplate,
} from '@/api/Glass'
import type { GlassTransition } from '@/api/Glass'
import type { GlassInformation } from '@/types/glass'
import { useUserInformationStore } from '@/stores/UserInformation'
import { downloadBlob } from '@/api/request'

const userStore = useUserInformationStore()

// 2 档登记/申请/入出库，3 档审核与报废，4 档删除；灰度期 can() 恒为 true
const canEdit = computed(() => userStore.can('glass', 2))
const canAudit = computed(() => userStore.can('glass', 3))
const canDelete = computed(() => userStore.can('glass', 4))

// 列表数据
const tableData = ref<GlassInformation[]>([])
const totalCount = ref(0)
const currentPage = ref(1)
const pageSize = ref(50)
const loading = ref(false)
// 侧边栏菜单索引：all 总览（除报废）/ view 审核 / scrap 报废管理
const activeIndex = ref('all')

// 检索与排序
const searchKeyword = ref('')
const sortKey = ref('in-desc')

// 状态展示元信息（见 API接口文档 7.0）
const STATE_META: Record<number, { text: string; tag: '' | 'success' | 'warning' | 'info' | 'danger' | 'primary' }> = {
    0: { text: '待入库', tag: 'warning' },
    1: { text: '在库', tag: 'success' },
    2: { text: '出库', tag: 'info' },
    3: { text: '报废', tag: 'danger' },
    4: { text: '审核中', tag: 'primary' },
    5: { text: '过审核', tag: 'success' },
}

function stateMeta(state: number) {
    return STATE_META[state] ?? { text: String(state), tag: 'info' as const }
}

// 状态机：各动作允许的源状态（见 7.0）
const canApply = (state: number) => state === 1
const canScrap = (state: number) => [0, 1, 4, 5].includes(state)

// 经过搜索过滤 + 排序后的列表
const displayedRows = computed(() => {
    let result = [...tableData.value]

    // 搜索过滤（条码 / 机种 / 料号 / 储位模糊匹配）
    if (searchKeyword.value.trim()) {
        const keyword = searchKeyword.value.trim().toLowerCase()
        result = result.filter((row) =>
            [row.code_id, row.model, row.panel_id, row.panel_describe, row.storage, row.user_id]
                .some((field) => (field ?? '').toLowerCase().includes(keyword)),
        )
    }

    // 排序（后端默认按入库日期倒序）
    switch (sortKey.value) {
        case 'in-desc':
            result.sort((a, b) => (b.in_date ?? '').localeCompare(a.in_date ?? ''))
            break
        case 'in-asc':
            result.sort((a, b) => (a.in_date ?? '').localeCompare(b.in_date ?? ''))
            break
        case 'code-asc':
            result.sort((a, b) => a.code_id.localeCompare(b.code_id))
            break
        case 'code-desc':
            result.sort((a, b) => b.code_id.localeCompare(a.code_id))
            break
    }

    return result
})

// 时间展示：后端格式 "YYYY-MM-DD HH:mm:ss"，截取到分钟
function formatDate(dateStr: string | null): string {
    return dateStr ? dateStr.slice(0, 16) : '-'
}

// 格式化文件大小
function formatSize(bytes: number): string {
    if (bytes === 0) return '0 B'
    const units = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`
}

// 提取后端信封 message，兜底为通用文案
function errorMessage(error: unknown, fallback: string): string {
    const err = error as { response?: { data?: { message?: string } }; message?: string }
    return err?.response?.data?.message || err?.message || fallback
}

// 菜单视图 → 后端 type 参数（见 7.2：all/review/scrap 为命名视图，0~5 为精确状态过滤）
function viewToType(index: string): string {
    switch (index) {
        case 'view':
            return 'review'
        case 'scrap':
            return 'scrap'
        default:
            return 'all'
    }
}

// 加载玻璃列表
async function loadList() {
    loading.value = true
    try {
        const res = await getGlassList({
            type: viewToType(activeIndex.value),
            page_number: currentPage.value,
            page_size: pageSize.value,
        })
        // 后端 type=all 已直接排除报废（state=3），无需客户端过滤
        tableData.value = res.items
        totalCount.value = res.total
    } catch (error) {
        console.error('加载玻璃列表失败:', error)
        ElMessage.error(errorMessage(error, '加载玻璃列表失败'))
    } finally {
        loading.value = false
    }
}

// 菜单切换
function handleMenuChange(index: string) {
    activeIndex.value = index
    currentPage.value = 1
    loadList()
}

// 分页大小改变
function handleSizeChange() {
    currentPage.value = 1
    loadList()
}

function handleSearchClear() {
    searchKeyword.value = ''
}

// 统一的状态流转调用
async function runTransition(codeId: string, payload: GlassTransition, successMsg: string) {
    try {
        await transitionGlass(codeId, payload)
        ElMessage.success(successMsg)
        loadList()
    } catch (error) {
        console.error('状态流转失败:', error)
        ElMessage.error(errorMessage(error, '操作失败'))
    }
}

// ===== 申请玻璃详情弹窗 =====
const applyDialogVisible = ref(false)
const applying = ref(false)
const applyGlassRow = ref<GlassInformation | null>(null)

// 打开申请弹窗（仅展示详情，不调接口）
function applyGlass(row: GlassInformation) {
    applyGlassRow.value = row
    applyDialogVisible.value = true
}

// 弹窗内确认申请 → 调用流转接口
async function confirmApply() {
    if (!applyGlassRow.value) return
    if (!userStore.userID?.trim()) {
        ElMessage.warning('未获取到登录用户工号，请重新登录后再试')
        return
    }
    applying.value = true
    try {
        await transitionGlass(applyGlassRow.value.code_id, {
            action: 'apply',
            user_id: userStore.userID,
        })
        ElMessage.success('申请成功，已转入审核')
        applyDialogVisible.value = false
        loadList()
    } catch (error) {
        console.error('申请玻璃失败:', error)
        ElMessage.error(errorMessage(error, '申请玻璃失败'))
    } finally {
        applying.value = false
    }
}

// 审核通过/驳回（4 → 5 过审核 / 0 待入库）
async function reviewGlass(row: GlassInformation, pass: boolean) {
    if (!userStore.userID?.trim()) {
        ElMessage.warning('未获取到登录用户工号，请重新登录后再试')
        return
    }
    try {
        const { value } = await ElMessageBox.prompt('请输入审核意见（可选）', pass ? '审核通过' : '审核驳回', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValue: '',
            type: pass ? 'success' : 'warning',
        })
        await runTransition(
            row.code_id,
            {
                action: pass ? 'approve' : 'reject',
                user_id: userStore.userID,
                choice: value || undefined,
            },
            pass ? '审核通过' : '已驳回申请',
        )
    } catch (error) {
        if (error !== 'cancel') {
            console.error('审核操作失败:', error)
        }
    }
}

// 报废（0、1、4、5 → 3 报废）
async function scrapGlass(row: GlassInformation) {
    if (!userStore.userID?.trim()) {
        ElMessage.warning('未获取到登录用户工号，请重新登录后再试')
        return
    }
    try {
        await ElMessageBox.confirm(`确定要报废玻璃「${row.code_id}」吗？报废后不可恢复。`, '报废玻璃', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        })
        await runTransition(
            row.code_id,
            { action: 'scrap', user_id: userStore.userID },
            '报废成功',
        )
    } catch (error) {
        if (error !== 'cancel') {
            console.error('报废失败:', error)
        }
    }
}

// 删除（任意状态可删）
async function removeGlass(row: GlassInformation) {
    try {
        await ElMessageBox.confirm(`确定要删除玻璃「${row.code_id}」吗？删除后无法恢复。`, '确认删除', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        })
        await deleteGlass(row.code_id)
        ElMessage.success('删除成功')
        loadList()
    } catch (error) {
        if (error !== 'cancel') {
            console.error('删除失败:', error)
            ElMessage.error(errorMessage(error, '删除失败'))
        }
    }
}

// ===== 登记对话框 =====
const registerDialogVisible = ref(false)
const registering = ref(false)
const registerFormRef = ref<FormInstance>()
const registerForm = ref({
    code_id: '',
    number: 1,
    model: '',
    panel_id: '',
    panel_describe: '',
    storage: '',
    // 初始状态选择：0 待入库 / 1 在库（选在库时登记后再逐条执行入库流转）
    state: 0,
})
const registerRules: FormRules = {
    code_id: [
        { required: true, message: '请输入玻璃条码', trigger: 'blur' },
        { min: 6, max: 6, message: '条码长度必须为 6 位', trigger: 'blur' },
    ],
}

function openRegisterDialog() {
    registerForm.value.code_id = ''
    registerForm.value.number = 1
    registerForm.value.model = ''
    registerForm.value.panel_id = ''
    registerForm.value.panel_describe = ''
    registerForm.value.storage = ''
    registerForm.value.state = 0
    registerDialogVisible.value = true
}

function handleRegisterClosed() {
    registerFormRef.value?.resetFields()
}

async function submitRegister() {
    if (!registerFormRef.value) return
    const valid = await registerFormRef.value.validate().catch(() => false)
    if (!valid) return

    registering.value = true
    try {
        if (!userStore.userID?.trim()) {
            ElMessage.warning('未获取到登录用户工号，请重新登录后再试')
            return
        }
        // 操作人与课别从登录信息全局变量取，不在弹窗中展示
        // state 直接传给登记接口（0=待入库，1=在库），后端支持直接指定初始状态
        const res = await createGlass({
            code_id: registerForm.value.code_id.trim(),
            number: registerForm.value.number,
            model: registerForm.value.model || undefined,
            panel_id: registerForm.value.panel_id || undefined,
            panel_describe: registerForm.value.panel_describe || undefined,
            storage: registerForm.value.storage || undefined,
            state: registerForm.value.state,
            user_id: userStore.userID,
            section: userStore.section || undefined,
        })
        const stateHint = registerForm.value.state === 1 ? '并已入库' : ''
        ElMessage.success(`登记成功${stateHint}，共 ${res.count} 条：${res.code_ids.join('、')}`)
        registerDialogVisible.value = false
        loadList()
    } catch (error) {
        console.error('登记失败:', error)
        ElMessage.error(errorMessage(error, '登记失败'))
    } finally {
        registering.value = false
    }
}

// ===== 批量登记（Excel 导入）对话框 =====
const importDialogVisible = ref(false)
const importing = ref(false)
const importUploadRef = ref<UploadInstance>()
const importFile = ref<File | null>(null)
const MAX_IMPORT_FILE_SIZE = 20 * 1024 * 1024

function openImportDialog() {
    importFile.value = null
    importDialogVisible.value = true
}

const handleImportFileChange: UploadProps['onChange'] = (uploadFile) => {
    const rawFile = uploadFile.raw as UploadRawFile | undefined
    if (rawFile) {
        if (rawFile.size > MAX_IMPORT_FILE_SIZE) {
            ElMessage.error('导入文件不能超过 20MB，请缩小文件后重试')
            clearImportFile()
            return
        }
        importFile.value = rawFile
    }
}

// 超出限制：已有文件时替换为新选文件
const handleImportExceed: UploadProps['onExceed'] = (files) => {
    importUploadRef.value?.clearFiles()
    const file = files[0] as UploadRawFile
    file.uid = Date.now()
    importUploadRef.value?.handleStart(file)
}

function clearImportFile() {
    importUploadRef.value?.clearFiles()
    importFile.value = null
}

function handleImportClosed() {
    importUploadRef.value?.clearFiles()
    importFile.value = null
}

// 下载导入模板（后端 /glasses/template）
async function handleDownloadTemplate() {
    try {
        const response = await downloadGlassTemplate()
        downloadBlob(response, 'glass-template.xlsx')
        ElMessage.success('模板下载成功')
    } catch (error) {
        console.error('下载模板失败:', error)
        ElMessage.error(errorMessage(error, '下载模板失败'))
    }
}

// 提交导入
async function submitImport() {
    if (!importFile.value) {
        ElMessage.warning('请选择文件')
        return
    }
    if (importFile.value.size > MAX_IMPORT_FILE_SIZE) {
        ElMessage.error('导入文件不能超过 20MB，请缩小文件后重试')
        return
    }
    // 操作人固定取登录用户工号，不在弹窗中展示
    if (!userStore.userID?.trim()) {
        ElMessage.warning('未获取到登录用户工号，请重新登录后再试')
        return
    }

    importing.value = true
    try {
        const res = await importGlasses(importFile.value, userStore.userID.trim())
        const skippedInfo = res.skipped > 0
            ? `，跳过 ${res.skipped} 条（${res.skipped_ids.join('、')}）`
            : ''
        ElMessage.success(`导入成功：新登记 ${res.imported} 条${skippedInfo}`)
        importDialogVisible.value = false
        loadList()
    } catch (error) {
        console.error('导入失败:', error)
        ElMessage.error(errorMessage(error, '导入失败'))
    } finally {
        importing.value = false
    }
}

onMounted(() => {
    loadList()
})
</script>
