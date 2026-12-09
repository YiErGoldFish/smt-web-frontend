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

/* 工具栏：检索 + 状态筛选 + 排序 */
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

.toolbar :deep(.el-input__wrapper),
.toolbar :deep(.el-select .el-input__wrapper) {
  border-radius: var(--radius-md);
  box-shadow: none;
  border: 1px solid var(--divider-gray);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.toolbar :deep(.el-input__wrapper:hover),
.toolbar :deep(.el-select .el-input__wrapper:hover) {
  border-color: var(--primary-color);
}

.toolbar :deep(.el-input__wrapper.is-focus) {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

.toolbar .filter-area {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  margin-left: auto;
}

.toolbar .sort-area {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.toolbar .filter-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  white-space: nowrap;
}

.toolbar .filter-area :deep(.el-select),
.toolbar .sort-area :deep(.el-select) {
  width: 140px;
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
.sample-table :deep(th.el-table__cell) {
  background: var(--background-gray) !important;
  color: var(--text-secondary);
  font-weight: var(--font-weight-medium);
}

.sample-table :deep(.el-table__row) {
  transition: background var(--transition-fast) var(--ease-in-out);
}

/* 按紧急程度给行底色：已过期红、即将到期橙 */
.sample-table :deep(.row-expired > td) {
  background-color: rgba(244, 67, 54, 0.04) !important;
}

.sample-table :deep(.row-expiring > td) {
  background-color: rgba(230, 162, 60, 0.05) !important;
}

/* 剩余天数文本着色 */
.text-danger {
  color: var(--danger-color, #f44336);
  font-weight: var(--font-weight-medium);
}

.text-warning {
  color: var(--warning-color, #e6a23c);
  font-weight: var(--font-weight-medium);
}

/* 操作按钮：统一悬停上浮效果 */
.sample-table :deep(.op-btn) {
  transition: all var(--transition-fast) var(--ease-in-out);
}

.sample-table :deep(.op-btn:hover) {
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

.empty-state > i {
  font-size: 4rem;
  margin-bottom: var(--spacing-5);
  color: var(--divider-gray);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.empty-state:hover > i {
  color: var(--primary-color);
  transform: scale(1.05);
}

.empty-state p {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-3);
  color: var(--gray-500);
}

.empty-state .empty-tip {
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-5);
}

/* 空状态按钮组：统一胶囊形状，拉开间距 */
.empty-state .empty-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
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
  background: linear-gradient(180deg, var(--primary-light) 0%, var(--white) 100%);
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

/* 表单输入框（维护与登记弹窗共用） */
.extend-form :deep(.el-input__wrapper),
.extend-form :deep(.el-input-number),
.extend-form :deep(.el-date-editor) {
  border-radius: var(--radius-md);
}

.extend-form :deep(.el-input__wrapper) {
  box-shadow: none;
  border: 1px solid var(--divider-gray);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.extend-form :deep(.el-input__wrapper:hover) {
  border-color: var(--primary-color);
}

.extend-form :deep(.el-input__wrapper.is-focus) {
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

  .toolbar .filter-area {
    margin-left: 0;
  }
}
</style>

<template>
  <div class="common-layout">
    <el-container>
      <el-main style="height: 100%; width: 100%">
        <div class="card-show" data-tour="sample-table">
          <!-- 工具栏：检索 + 状态筛选 + 排序 -->
          <div class="toolbar" data-tour="sample-toolbar">
            <el-input
              class="search-box"
              v-model="searchKeyword"
              placeholder="搜索机种 / SN / 站点 / 负责人…"
              :prefix-icon="Search"
              clearable
              @clear="handleSearchClear"
            />
            <div class="filter-area">
              <span class="filter-label">状态</span>
              <el-select v-model="statusFilter" :teleported="false">
                <el-option
                  v-for="option in statusOptions"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </el-select>
            </div>
            <div class="sort-area">
              <span class="filter-label">排序</span>
              <el-select v-model="sortKey" :teleported="false">
                <el-option label="最紧急在前" value="urgent-first" />
                <el-option label="最紧急在后" value="urgent-last" />
                <el-option label="机种 A-Z" value="model-asc" />
                <el-option label="机种 Z-A" value="model-desc" />
              </el-select>
            </div>
          </div>
          <!-- 搜索结果提示 -->
          <div v-if="(searchKeyword || statusFilter !== 'all') && !loading" class="search-hint">
            <span>筛选找到 {{ displayedRows.length }} 条结果</span>
            <button class="clear-btn" @click="handleFilterClear">清除筛选</button>
          </div>
          <!-- 加载状态 -->
          <div v-if="loading" class="loading-state">
            <el-icon class="is-loading" :size="32">
              <Loading />
            </el-icon>
          </div>
          <!-- 空状态 -->
          <div v-else-if="items.length === 0" class="empty-state">
            <i class="fas fa-bell-slash"></i>
            <p>{{ viewType === 'warning' ? '暂无临近到期的点检记录' : '暂无点检记录' }}</p>
            <span class="empty-tip">{{
              viewType === 'warning'
                ? '所有点检记录均在提醒阈值内，可稍后再来查看'
                : '当前范围内还没有登记任何点检记录'
            }}</span>
            <div class="empty-actions">
              <PermissionButton :allowed="canEdit" module="sample" :level="2" type="primary" round @click="openRegisterDialog">
                <i class="fas fa-file-circle-plus"></i>&nbsp;登记点检
              </PermissionButton>
              <el-button round @click="loadData">
                <i class="fas fa-arrow-rotate-right"></i>&nbsp;刷新
              </el-button>
            </div>
          </div>
          <!-- 到期提醒列表 -->
          <el-table
            v-else
            class="sample-table"
            :data="pagedRows"
            table-layout="auto"
            style="width: 100%"
            :row-class-name="rowClassName"
          >
            <el-table-column prop="model" label="机种名称" min-width="100" show-overflow-tooltip />
            <el-table-column prop="sn" label="Sample SN" min-width="110" show-overflow-tooltip />
            <el-table-column prop="station" label="站点" width="80" show-overflow-tooltip />
            <el-table-column prop="owner" label="负责人" width="90" show-overflow-tooltip />
            <el-table-column label="状态" width="95">
              <template #default="{ row }">
                <el-tag :type="statusTagType(row.status)" size="small" round>
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="btime" label="开始使用时间" min-width="115" />
            <el-table-column prop="etime" label="使用有效期" min-width="115" />
            <el-table-column label="提醒天数" width="90">
              <template #default="{ row }">{{ row.warningtime ?? '-' }}</template>
            </el-table-column>
            <el-table-column label="剩余天数" width="110">
              <template #default="{ row }">
                <span
                  :class="
                    row.status === '已过期'
                      ? 'text-danger'
                      : row.status === '即将到期'
                        ? 'text-warning'
                        : ''
                  "
                >
                  {{ remainingText(row.remaining_days) }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="120" fixed="right">
              <template #default="{ row }">
                <PermissionButton
                  :allowed="canEdit"
                  module="sample"
                  :level="2"
                  class="op-btn"
                  type="success"
                  size="small"
                  round
                  title="即将到期，及时维护"
                  @click="openMaintainDialog(row)"
                >
                  <i class="fas fa-wrench"></i>
                </PermissionButton>
                <PermissionButton
                  :allowed="canDelete"
                  module="sample"
                  :level="3"
                  class="op-btn"
                  type="danger"
                  size="small"
                  round
                  title="删除记录"
                  @click="removeRecord(row)"
                >
                  <i class="fas fa-trash"></i>
                </PermissionButton>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="foot-show">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :total="displayedRows.length"
            :page-sizes="[50, 100, 200, 300]"
            layout="total,sizes,prev,pager,next,jumper"
          />
        </div>
      </el-main>
      <el-aside class="layout-aside" width="250px">
        <SideCard
          :expiredCount="expiredCount"
          :expiringCount="expiringCount"
          :active-index="viewType"
          :section-query="viewSection ?? ''"
          @view-change="handleViewChange"
          @register="openRegisterDialog"
          @import="openImportDialog"
          @export="handleExport"
          @refresh="loadData"
        />
      </el-aside>
    </el-container>

    <!-- 记录维护对话框 -->
    <el-dialog
      v-model="maintainDialogVisible"
      width="min(520px, 92vw)"
      @closed="handleMaintainClosed"
    >
      <template #header>
        <div class="dialog-header">
          <div class="dialog-header-icon">
            <i class="fas fa-wrench"></i>
          </div>
          <div>
            <h3 class="dialog-title">记录维护</h3>
            <p class="dialog-subtitle">
              即将到期及时维护，更新有效期与提醒信息
              <template v-if="maintainTarget"
                >｜{{ maintainTarget.model ?? '-' }}（SN：{{ maintainTarget.sn ?? '-' }}）</template
              >
            </p>
          </div>
        </div>
      </template>
      <el-form
        class="extend-form"
        ref="maintainFormRef"
        :model="maintainForm"
        :rules="maintainRules"
        label-position="top"
      >
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item prop="etime">
              <template #label>
                <span class="form-label"><i class="fas fa-calendar-check"></i> 使用有效期</span>
              </template>
              <el-date-picker
                v-model="maintainForm.etime"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择新的有效期"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="warningtime">
              <template #label>
                <span class="form-label"><i class="fas fa-bell"></i> 逾期提醒天数</span>
              </template>
              <el-input-number
                v-model="maintainForm.warningtime"
                :min="1"
                :max="365"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item prop="owner">
              <template #label>
                <span class="form-label"><i class="fas fa-user"></i> 负责人</span>
              </template>
              <el-input
                v-model="maintainForm.owner"
                placeholder="请输入负责人（可选）"
                maxlength="16"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="state">
              <template #label>
                <span class="form-label"><i class="fas fa-circle-info"></i> 状态</span>
              </template>
              <el-input
                v-model="maintainForm.state"
                placeholder="如：使用中（可选）"
                maxlength="16"
                clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button round @click="maintainDialogVisible = false">
          <i class="fas fa-xmark"></i>&nbsp;取消
        </el-button>
        <el-button type="primary" round :loading="maintaining" @click="submitMaintain">
          <i v-if="!maintaining" class="fas fa-check"></i>&nbsp;{{
            maintaining ? '维护中…' : '确认维护'
          }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 登记点检对话框 -->
    <el-dialog
      v-model="registerDialogVisible"
      width="min(560px, 92vw)"
      @closed="handleRegisterClosed"
    >
      <template #header>
        <div class="dialog-header">
          <div class="dialog-header-icon">
            <i class="fas fa-file-circle-plus"></i>
          </div>
          <div>
            <h3 class="dialog-title">登记点检</h3>
            <p class="dialog-subtitle">新增一条点检记录，课别与添加人由后端自动补全</p>
          </div>
        </div>
      </template>
      <el-form
        class="extend-form"
        ref="registerFormRef"
        :model="registerForm"
        :rules="registerRules"
        label-position="top"
      >
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item prop="model">
              <template #label>
                <span class="form-label"><i class="fas fa-desktop"></i> 机种名称</span>
              </template>
              <el-input
                v-model="registerForm.model"
                placeholder="请输入机种名称"
                maxlength="32"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="sn">
              <template #label>
                <span class="form-label"><i class="fas fa-barcode"></i> Sample SN</span>
              </template>
              <el-input
                v-model="registerForm.sn"
                placeholder="请输入 Sample SN"
                maxlength="32"
                clearable
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item prop="station">
              <template #label>
                <span class="form-label"><i class="fas fa-location-dot"></i> 站点</span>
              </template>
              <el-input
                v-model="registerForm.station"
                placeholder="如：AOI（可选）"
                maxlength="16"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="result">
              <template #label>
                <span class="form-label"><i class="fas fa-clipboard-check"></i> 点检结果</span>
              </template>
              <el-select
                v-model="registerForm.result"
                placeholder="请选择点检结果"
                style="width: 100%"
              >
                <el-option label="正常使用" value="正常使用" />
                <el-option label="即将逾期" value="即将逾期" />
                <el-option label="已逾期" value="已逾期" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item prop="btime">
              <template #label>
                <span class="form-label"><i class="fas fa-calendar-day"></i> 开始使用时间</span>
              </template>
              <el-date-picker
                v-model="registerForm.btime"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择开始使用时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="etime">
              <template #label>
                <span class="form-label"><i class="fas fa-calendar-check"></i> 使用有效期</span>
              </template>
              <el-date-picker
                v-model="registerForm.etime"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择到期日"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item prop="owner">
              <template #label>
                <span class="form-label"><i class="fas fa-user"></i> 负责人</span>
              </template>
              <el-input
                v-model="registerForm.owner"
                placeholder="请输入负责人（可选）"
                maxlength="16"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="state">
              <template #label>
                <span class="form-label"><i class="fas fa-circle-info"></i> 状态</span>
              </template>
              <el-select v-model="registerForm.state" placeholder="请选择状态" style="width: 100%">
                <el-option label="正常使用" value="正常使用" />
                <el-option label="即将逾期" value="即将逾期" />
                <el-option label="已逾期" value="已逾期" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item prop="warningtime">
              <template #label>
                <span class="form-label"><i class="fas fa-bell"></i> 逾期提醒天数</span>
              </template>
              <el-input-number
                v-model="registerForm.warningtime"
                :min="1"
                :max="365"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button round @click="registerDialogVisible = false">
          <i class="fas fa-xmark"></i>&nbsp;取消
        </el-button>
        <el-button type="primary" round :loading="registering" @click="submitRegister">
          <i v-if="!registering" class="fas fa-check"></i>&nbsp;{{
            registering ? '登记中…' : '确认登记'
          }}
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
            <h3 class="dialog-title">批量登记点检</h3>
            <p class="dialog-subtitle">按模板列顺序解析 Excel，批量导入点检记录</p>
          </div>
        </div>
      </template>
      <el-form class="extend-form" label-position="top">
        <el-form-item>
          <template #label>
            <span class="form-label"><i class="fas fa-file-excel"></i> 选择文件</span>
          </template>
          <el-upload
            v-if="!importFile"
            ref="importUploadRef"
            class="upload-dragger"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="handleImportFileChange"
            :limit="1"
            :on-exceed="handleImportExceed"
            accept=".xlsx,.xls"
            drag
          >
            <div class="upload-placeholder">
              <div class="upload-icon-circle">
                <i class="fas fa-file-import"></i>
              </div>
              <div class="upload-text">将 Excel 拖到此处，或<em>点击选择</em></div>
              <div class="upload-tip">支持 .xlsx / .xls 格式，单文件最大 20MB</div>
            </div>
          </el-upload>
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
            <span>请按导入模板填写，空行自动跳过</span>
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
        <el-button
          type="primary"
          round
          :loading="importing"
          :disabled="!importFile"
          @click="submitImport"
        >
          <i v-if="!importing" class="fas fa-upload"></i>&nbsp;{{
            importing ? '导入中…' : '确认导入'
          }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, watch } from 'vue'
import { Loading, Search } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type {
  FormInstance,
  FormRules,
  UploadInstance,
  UploadProps,
  UploadRawFile,
} from 'element-plus'
import SideCard from '@/components/sample/SideCard.vue'
import PermissionButton from '@/components/base/PermissionButton.vue'
import {
  getExpiringSamples,
  updateSample,
  deleteSample,
  createSample,
  exportSamples,
  importSamples,
  downloadSampleTemplate,
} from '@/api/Sample'
import type { ExpiringSampleItem, ExpiringViewType } from '@/api/Sample'
import { downloadBlob } from '@/api/request'
import { useUserInformationStore } from '@/stores/UserInformation'

const userStore = useUserInformationStore()

// 2 档登记/维护/导入，3 档才能删除；灰度期 can() 恒为 true
const canEdit = computed(() => userStore.can('sample', 2))
const canDelete = computed(() => userStore.can('sample', 3))

// 列表数据
const items = ref<ExpiringSampleItem[]>([])
const expiredCount = ref(0)
const expiringCount = ref(0)
const loading = ref(false)
// 视图类型：warning 到期提醒 / section 本课记录 / all 全部记录（见 6.7）
const viewType = ref<ExpiringViewType>('warning')
// 查询课别：section 未传时后端自动取当前登录用户课别；type=all 时后端忽略
const viewSection = ref<string | undefined>(undefined)

// 分页（接口未分页，前端切片展示）
const currentPage = ref(1)
const pageSize = ref(50)

// 检索、状态筛选与排序
const searchKeyword = ref('')
const statusFilter = ref('all')
const sortKey = ref('urgent-first')

// 状态筛选选项：告警视图只有即将到期/已过期；记录视图额外含正常/未设置
const statusOptions = computed(() => {
  const base = [
    { label: '全部状态', value: 'all' },
    { label: '即将到期', value: '即将到期' },
    { label: '已过期', value: '已过期' },
  ]
  if (viewType.value !== 'warning') {
    base.push({ label: '正常', value: '正常' }, { label: '未设置', value: '未设置' })
  }
  return base
})

// 经过搜索过滤 + 状态筛选 + 排序后的列表
const displayedRows = computed(() => {
  let result = [...items.value]

  // 搜索过滤（机种 / SN / 站点 / 负责人模糊匹配）
  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.trim().toLowerCase()
    result = result.filter((row) =>
      [row.model, row.sn, row.station, row.owner].some((field) =>
        (field ?? '').toLowerCase().includes(keyword),
      ),
    )
  }

  // 状态筛选
  if (statusFilter.value !== 'all') {
    result = result.filter((row) => row.status === statusFilter.value)
  }

  // 排序（后端默认按 remaining_days 升序，即最紧急在前；未设置/null 恒排最后）
  // 不能把 null 当 Infinity 相减：两个 null 会得到 NaN，顺序随机
  const compareRemainingAsc = (a: number | null, b: number | null) => {
    if (a === null && b === null) return 0
    if (a === null) return 1
    if (b === null) return -1
    return a - b
  }
  switch (sortKey.value) {
    case 'urgent-first':
      result.sort((a, b) => compareRemainingAsc(a.remaining_days, b.remaining_days))
      break
    case 'urgent-last':
      result.sort((a, b) => {
        const ra = a.remaining_days
        const rb = b.remaining_days
        if (ra === null && rb === null) return 0
        if (ra === null) return 1
        if (rb === null) return -1
        return rb - ra
      })
      break
    case 'model-asc':
      result.sort((a, b) => (a.model ?? '').localeCompare(b.model ?? '', 'zh-CN'))
      break
    case 'model-desc':
      result.sort((a, b) => (b.model ?? '').localeCompare(a.model ?? '', 'zh-CN'))
      break
  }

  return result
})

// 当前页数据（前端分页）
const pagedRows = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return displayedRows.value.slice(start, start + pageSize.value)
})

// 按紧急程度给行加底色：正常/未设置不着色
function rowClassName({ row }: { row: ExpiringSampleItem }): string {
  if (row.status === '已过期') return 'row-expired'
  if (row.status === '即将到期') return 'row-expiring'
  return ''
}

// 状态标签配色
function statusTagType(
  status: ExpiringSampleItem['status'],
): 'danger' | 'warning' | 'success' | 'info' {
  if (status === '已过期') return 'danger'
  if (status === '即将到期') return 'warning'
  if (status === '正常') return 'success'
  return 'info'
}

// 剩余天数展示文案：null 为未设置，负数为已过期天数，0 为今天到期
function remainingText(remainingDays: number | null): string {
  if (remainingDays === null) return '未设置'
  if (remainingDays < 0) return `已过期 ${-remainingDays} 天`
  if (remainingDays === 0) return '今天到期'
  return `剩 ${remainingDays} 天`
}

// 提取后端信封 message，兜底为通用文案
function errorMessage(error: unknown, fallback: string): string {
  const err = error as { response?: { data?: { message?: string } }; message?: string }
  return err?.response?.data?.message || err?.message || fallback
}

// 请求序号：快速切换视图时只认最后一次响应，避免旧结果覆盖新视图
let loadSeq = 0

// 加载列表（按视图类型查询；提醒阈值由每条记录自身 warningtime 与全局默认值取较大者）
async function loadData(): Promise<boolean> {
  const seq = ++loadSeq
  loading.value = true
  try {
    const res = await getExpiringSamples(viewType.value, viewSection.value)
    if (seq !== loadSeq) return true
    items.value = res.items
    expiredCount.value = res.expired_count
    expiringCount.value = res.expiring_count
    return true
  } catch (error) {
    if (seq !== loadSeq) return true
    console.error('加载点检记录失败:', error)
    ElMessage.error(errorMessage(error, '加载点检记录失败'))
    return false
  } finally {
    if (seq === loadSeq) loading.value = false
  }
}

// 筛选/排序条件变化后回到第一页，避免停留在越界页码看到空列表
watch([searchKeyword, statusFilter, sortKey], () => {
  currentPage.value = 1
})

// 侧边栏视图切换：请求成功才提交视图状态，失败回退，避免侧栏高亮与列表数据不一致
async function handleViewChange(type: ExpiringViewType, section: string | undefined) {
  const prevType = viewType.value
  const prevSection = viewSection.value
  viewType.value = type
  viewSection.value = section
  // 切到告警视图时，若当前筛选的正常/未设置已不在选项内则重置
  if (type === 'warning' && (statusFilter.value === '正常' || statusFilter.value === '未设置')) {
    statusFilter.value = 'all'
  }
  currentPage.value = 1
  if (!await loadData()) {
    viewType.value = prevType
    viewSection.value = prevSection
  }
}

function handleSearchClear() {
  searchKeyword.value = ''
}

function handleFilterClear() {
  searchKeyword.value = ''
  statusFilter.value = 'all'
}

// ===== 记录维护对话框 =====
const maintainDialogVisible = ref(false)
const maintaining = ref(false)
const maintainFormRef = ref<FormInstance>()
const maintainTarget = ref<ExpiringSampleItem | null>(null)
const maintainForm = ref({
  etime: '',
  warningtime: 30,
  owner: '',
  state: '',
})
const maintainRules: FormRules = {
  etime: [{ required: true, message: '请选择使用有效期', trigger: 'change' }],
}

// 维护：对即将到期的记录及时维护，填写维护后的新有效期
function openMaintainDialog(row: ExpiringSampleItem) {
  maintainTarget.value = row
  maintainForm.value.etime = ''
  maintainForm.value.warningtime = row.warningtime ?? 30
  maintainForm.value.owner = row.owner ?? ''
  maintainForm.value.state = row.state ?? '使用中'
  maintainDialogVisible.value = true
}

function handleMaintainClosed() {
  maintainTarget.value = null
  maintainFormRef.value?.resetFields()
}

async function submitMaintain() {
  if (!maintainFormRef.value || !maintainTarget.value) return
  const valid = await maintainFormRef.value.validate().catch(() => false)
  if (!valid) return

  maintaining.value = true
  try {
    // 只更新有值的字段，PATCH 语义下未传字段保持原样
    await updateSample(maintainTarget.value.id, {
      etime: maintainForm.value.etime,
      warningtime: maintainForm.value.warningtime || undefined,
      owner: maintainForm.value.owner.trim() || undefined,
      state: maintainForm.value.state.trim() || undefined,
    })
    ElMessage.success('维护成功')
    maintainDialogVisible.value = false
    loadData()
  } catch (error) {
    console.error('维护失败:', error)
    ElMessage.error(errorMessage(error, '维护失败'))
  } finally {
    maintaining.value = false
  }
}

// ===== 登记点检对话框 =====
const registerDialogVisible = ref(false)
const registering = ref(false)
const registerFormRef = ref<FormInstance>()
const registerForm = ref({
  model: '',
  sn: '',
  station: '',
  result: '',
  btime: '',
  etime: '',
  owner: '',
  state: '',
  warningtime: 30,
})
const registerRules: FormRules = {
  model: [{ required: true, message: '请输入机种名称', trigger: 'blur' }],
  sn: [{ required: true, message: '请输入 Sample SN', trigger: 'blur' }],
}

function openRegisterDialog() {
  registerForm.value = {
    model: '',
    sn: '',
    station: '',
    result: '',
    btime: '',
    etime: '',
    owner: userStore.username,
    state: '正常使用',
    warningtime: 30,
  }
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
    const f = registerForm.value
    // section/adder 不传，由后端用登录用户信息自动补全
    await createSample({
      model: f.model.trim(),
      sn: f.sn.trim(),
      station: f.station.trim() || undefined,
      result: f.result.trim() || undefined,
      btime: f.btime || undefined,
      etime: f.etime || undefined,
      owner: f.owner.trim() || undefined,
      state: f.state.trim() || undefined,
      warningtime: f.warningtime || undefined,
    })
    ElMessage.success('登记成功')
    registerDialogVisible.value = false
    loadData()
  } catch (error) {
    console.error('登记失败:', error)
    ElMessage.error(errorMessage(error, '登记失败'))
  } finally {
    registering.value = false
  }
}

// 格式化文件大小
function formatSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`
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

// 下载导入模板（后端 /samples/template）
async function handleDownloadTemplate() {
  try {
    const response = await downloadSampleTemplate()
    downloadBlob(response, 'sample-template.xlsx')
    ElMessage.success('模板下载成功')
  } catch (error) {
    console.error('下载模板失败:', error)
    ElMessage.error(errorMessage(error, '下载模板失败'))
  }
}

// 提交批量导入
async function submitImport() {
  if (!importFile.value) {
    ElMessage.warning('请选择文件')
    return
  }
  if (importFile.value.size > MAX_IMPORT_FILE_SIZE) {
    ElMessage.error('导入文件不能超过 20MB，请缩小文件后重试')
    return
  }
  importing.value = true
  try {
    const res = (await importSamples(
      importFile.value,
      userStore.userID || '',
      userStore.section || '',
    )) as any
    const inserted = res.inserted_count ?? res.imported ?? 0
    const skipped = res.skipped ?? 0
    const skippedInfo =
      skipped > 0
        ? `，跳过 ${skipped} 条${res.skipped_ids?.length ? '（' + res.skipped_ids.join('、') + '）' : ''}`
        : ''
    ElMessage.success(`导入成功：新登记 ${inserted} 条${skippedInfo}`)
    importDialogVisible.value = false
    loadData()
  } catch (error) {
    console.error('导入失败:', error)
    ElMessage.error(errorMessage(error, '导入失败'))
  } finally {
    importing.value = false
  }
}

// 导出当前视角的点检数据（Excel 文件流）
const exporting = ref(false)

async function handleExport() {
  if (exporting.value) return
  exporting.value = true
  try {
    const response = await exportSamples(viewSection.value)
    downloadBlob(response, `sample_data_${Date.now()}.xlsx`)
    ElMessage.success('导出成功')
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error(errorMessage(error, '导出失败'))
  } finally {
    exporting.value = false
  }
}

// 删除记录
async function removeRecord(row: ExpiringSampleItem) {
  try {
    await ElMessageBox.confirm(
      `确定要删除记录「${row.model ?? '-'}（SN：${row.sn ?? '-'}）」吗？删除后无法恢复。`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      },
    )
    await deleteSample(row.id)
    ElMessage.success('删除成功')
    loadData()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error(errorMessage(error, '删除失败'))
    }
  }
}

onMounted(() => {
  loadData()
})
</script>
