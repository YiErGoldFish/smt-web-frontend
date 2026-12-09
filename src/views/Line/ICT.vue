<style lang="css" scoped>
/* 页面根容器：与 Inquire 页面一致的渐变背景 */
.common-layout {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  background: linear-gradient(180deg,
      var(--background-gray) 0%,
      var(--white) 40%,
      var(--background-gray) 100%);
  padding: var(--spacing-4);
  box-sizing: border-box;
}

/* 提示与结果区的常驻容器（复刻父级 flex 布局，供页面引导锚定） */
.result-zone {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 筛选区域卡片 */
.filter-card {
  width: 100%;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-5);
  box-sizing: border-box;
  transition: all var(--transition-normal) var(--ease-in-out);
}

.filter-card:hover {
  box-shadow: var(--shadow-lg);
}

.filter-title {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--primary-color);
  margin-bottom: var(--spacing-3);
}

.filter-title i {
  font-size: var(--font-size-sm);
}

.filter-title .retry-hint {
  margin-left: auto;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-normal);
  color: var(--error-color);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: var(--spacing-1);
}

.filter-title .retry-hint:hover {
  opacity: var(--opacity-hover);
}

.filter-row {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  gap: var(--spacing-4);
}

.filter-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  min-width: 0;
}

.filter-item span {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-secondary);
}

.filter-btn {
  display: flex;
  align-items: flex-end;
  gap: var(--spacing-2);
}

/* 筛选输入框统一风格 */
.filter-item :deep(.el-input__wrapper),
.filter-item :deep(.el-select .el-input__wrapper) {
  border-radius: var(--radius-md);
  box-shadow: none;
  border: 1px solid var(--divider-gray);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.filter-item :deep(.el-input__wrapper:hover),
.filter-item :deep(.el-select .el-input__wrapper:hover) {
  border-color: var(--primary-color);
}

.filter-item :deep(.el-input__wrapper.is-focus),
.filter-item :deep(.el-select .el-input__wrapper.is-focus) {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

/* 主内容卡片 */
.card-show {
  width: 100%;
  height: calc(100vh - 330px);
  min-height: 400px;
  overflow: auto;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  margin-top: var(--spacing-4);
  padding: var(--spacing-5);
  box-sizing: border-box;
  transition: all var(--transition-normal) var(--ease-in-out);
}

.card-show:hover {
  box-shadow: var(--shadow-lg);
}

/* 工具栏 */
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  padding-bottom: var(--spacing-4);
  border-bottom: 1px solid var(--divider-gray);
}

.toolbar .result-info {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.toolbar .result-info i {
  color: var(--primary-color);
}

.toolbar .button-group {
  display: flex;
  gap: var(--spacing-2);
}

/* 表格容器 */
.table-show {
  width: 100%;
  margin-top: var(--spacing-4);
}

/* 表格样式优化 */
.ict-table :deep(th.el-table__cell) {
  background: var(--background-gray) !important;
  color: var(--text-secondary);
  font-weight: var(--font-weight-medium);
}

.ict-table :deep(.el-table__row) {
  transition: background var(--transition-fast) var(--ease-in-out);
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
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

/* 分页区域：独立卡片，固定显示 */
.foot-show {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--spacing-4) 0;
  margin-top: var(--spacing-4);
  background: var(--white);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
}

:deep(.el-pagination) {
  padding: 0;
}

/* 弹窗样式 */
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

/* 表单标签 */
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
.ict-form :deep(.el-input__wrapper),
.ict-form :deep(.el-select .el-input__wrapper) {
  border-radius: var(--radius-md);
}

.ict-form :deep(.el-input__wrapper) {
  box-shadow: none;
  border: 1px solid var(--divider-gray);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.ict-form :deep(.el-input__wrapper:hover) {
  border-color: var(--primary-color);
}

.ict-form :deep(.el-input__wrapper.is-focus) {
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

/* 已选文件预览 */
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
    padding: var(--spacing-3);
  }

  .filter-row {
    flex-wrap: wrap;
  }

  .filter-item {
    flex: 1 1 calc(50% - var(--spacing-4));
    min-width: calc(50% - var(--spacing-4));
  }

  .filter-btn {
    flex: 1 1 100%;
    justify-content: flex-end;
  }
}

@media (max-width: 576px) {
  .common-layout {
    padding: var(--spacing-2);
  }

  .filter-card {
    padding: var(--spacing-3);
    border-radius: var(--radius-md);
  }

  .filter-item {
    flex: 1 1 100%;
    min-width: 100%;
  }

  .card-show {
    padding: var(--spacing-3);
    border-radius: var(--radius-md);
  }

  .toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .toolbar .button-group {
    justify-content: flex-end;
  }
}

/* 操作提示卡片（与 Inquire 页面一致） */
.tips-card {
  width: 100%;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  padding: var(--spacing-5) var(--spacing-6);
  box-sizing: border-box;
  margin-top: var(--spacing-4);
}

.tips-title {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  margin-bottom: var(--spacing-4);
}

.tips-title i {
  color: var(--primary-color);
}

.tips-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.tip-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-3);
  padding: var(--spacing-3) var(--spacing-4);
  border-radius: var(--radius-md);
  background: var(--background-gray);
  transition: all var(--transition-fast) var(--ease-in-out);
}

.tip-item:hover {
  background: var(--primary-light);
}

.tip-item .tip-icon {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
  background: rgba(30, 136, 229, 0.1);
  color: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-sm);
  flex-shrink: 0;
}

.tip-item .tip-content {
  flex: 1;
}

.tip-item .tip-content h4 {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  margin-bottom: var(--spacing-1);
}

.tip-item .tip-content p {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
}

.tip-item .tip-tag {
  font-size: var(--font-size-xs);
  padding: 2px 10px;
  border-radius: var(--radius-full);
  background: var(--primary-light);
  color: var(--primary-color);
  white-space: nowrap;
  align-self: center;
}
</style>

<template>
  <div class="common-layout">
    <!-- 筛选区域 -->
    <div class="filter-card" data-tour="ict-filters">
      <div class="filter-title">
        <i class="fas fa-filter"></i>
        查询条件
        <span v-if="!filtersLoaded" class="retry-hint" @click="loadFilterOptions">
          <i class="fas fa-rotate-right"></i> 筛选项加载失败，点击重试
        </span>
      </div>
      <div class="filter-row">
        <div class="filter-item">
          <span>机种 <span style="color: var(--error-color);">*</span></span>
          <el-input v-model="filterModel" placeholder="输入机种名称（必填）" clearable />
        </div>
        <div class="filter-item">
          <span>站点 <span style="color: var(--error-color);">*</span></span>
          <el-select v-model="filterStation" placeholder="选择站点（必填）" clearable style="width: 100%">
            <el-option v-for="item in stationOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </div>
        <div class="filter-btn" data-tour="ict-actions">
          <el-button type="primary" round @click="handleSearch">
            <i class="fas fa-magnifying-glass"></i>&nbsp;查询
          </el-button>
          <el-button round @click="handleClear">
            <i class="fas fa-rotate-right"></i>&nbsp;重置
          </el-button>
          <PermissionButton :allowed="canEdit" module="ict" :level="2" type="success" round @click="importDialogVisible = true">
            <i class="fas fa-file-import"></i>&nbsp;上传维护
          </PermissionButton>
        </div>
      </div>
    </div>

    <!-- 操作提示与结果区域（外层容器常驻供页面引导锚定） -->
    <div class="result-zone" data-tour="ict-results">
      <!-- 操作提示（未查询时显示） -->
      <div v-if="!hasSearched" class="tips-card">
      <div class="tips-title">
        <i class="fas fa-lightbulb"></i>
        操作提示
      </div>
      <div class="tips-list">
        <div class="tip-item">
          <div class="tip-icon">
            <i class="fas fa-magnifying-glass"></i>
          </div>
          <div class="tip-content">
            <h4>条件查询</h4>
            <p>输入机种名称或选择站点后点击查询，浏览 ICT 测试标准数据</p>
          </div>
        </div>
        <div class="tip-item">
          <div class="tip-icon">
            <i class="fas fa-file-export"></i>
          </div>
          <div class="tip-content">
            <h4>数据导出</h4>
            <p>查询结果可导出为 Excel 文件，支持按机种/站点筛选导出</p>
          </div>
        </div>
        <div class="tip-item">
          <div class="tip-icon">
            <i class="fas fa-file-import"></i>
          </div>
          <div class="tip-content">
            <h4>上传维护</h4>
            <p>有权限的用户可上传 Excel 更新 ICT 标准数据，变动后将邮件通知全课人员</p>
          </div>
          <span class="tip-tag">核心功能</span>
        </div>
      </div>
    </div>

    <!-- 结果展示区域（查询后才显示） -->
    <div v-if="hasSearched" class="card-show">
      <!-- 工具栏 -->
      <div class="toolbar">
        <div class="result-info">
          <i class="fas fa-database"></i>
          <span>共 <strong>{{ totalCount }}</strong> 条记录</span>
        </div>
        <div class="button-group">
          <el-button type="success" round :disabled="tableData.length === 0" :loading="exporting" @click="handleExport">
            <i class="fas fa-file-export"></i>&nbsp;导出
          </el-button>
          <PermissionButton :allowed="canDelete" module="ict" :level="3" type="danger" round :disabled="totalCount === 0" @click="handleDelete">
            <i class="fas fa-trash"></i>&nbsp;删除
          </PermissionButton>
        </div>
      </div>

      <!-- 加载状态 -->
      <div v-if="loading" class="loading-state">
        <el-icon class="is-loading" :size="32">
          <Loading />
        </el-icon>
      </div>

      <!-- 空状态 -->
      <div v-else-if="tableData.length === 0" class="empty-state">
        <i class="fas fa-microchip"></i>
        <p>暂无 ICT 标准数据，请调整条件后查询或导入新数据</p>
      </div>

      <!-- 数据表格 -->
      <div v-else class="table-show">
        <el-table class="ict-table" :data="tableData" style="width: 100%" stripe table-layout="auto">
          <el-table-column v-for="header in tableHeaders" :key="header" :prop="header" :label="header" min-width="120"
            show-overflow-tooltip />
        </el-table>
      </div>
    </div>

    <!-- 分页（独立于卡片，固定显示） -->
    <div v-if="hasSearched && totalCount > 0" class="foot-show">
      <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :total="totalCount"
        :page-sizes="[50, 100, 200, 300]" layout="total,sizes,prev,pager,next,jumper" @current-change="loadData"
        @size-change="handleSizeChange" />
    </div>
    </div>

    <!-- 导入对话框 -->
    <el-dialog v-model="importDialogVisible" width="min(520px, 92vw)" @closed="handleImportClosed">
      <template #header>
        <div class="dialog-header">
          <div class="dialog-header-icon">
            <i class="fas fa-file-import"></i>
          </div>
          <div>
            <h3 class="dialog-title">导入 ICT 标准数据</h3>
            <p class="dialog-subtitle">上传 DCL/TXT/Excel 文件，导入 ICT 测试标准数据</p>
          </div>
        </div>
      </template>
      <el-form class="ict-form" label-position="top">
        <el-form-item>
          <template #label>
            <span class="form-label"><i class="fas fa-file-excel"></i> 选择文件</span>
          </template>
          <el-upload v-if="!importFile" ref="importUploadRef" class="upload-dragger" :auto-upload="false"
            :show-file-list="false" :on-change="handleImportFileChange" :limit="1" :on-exceed="handleImportExceed"
            accept=".dcl,.txt,.xlsx,.xls" drag>
            <div class="upload-placeholder">
              <div class="upload-icon-circle">
                <i class="fas fa-file-import"></i>
              </div>
              <div class="upload-text">
                将 Excel 拖到此处，或<em>点击选择</em>
              </div>
              <div class="upload-tip">支持 .dcl / .txt / .xlsx / .xls 格式，单文件最大 20MB</div>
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
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item>
              <template #label>
                <span class="form-label"><i class="fas fa-desktop"></i> 机种</span>
              </template>
              <el-input v-model="importForm.model" placeholder="请输入机种（必填）" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item>
              <template #label>
                <span class="form-label"><i class="fas fa-industry"></i> 站点</span>
              </template>
              <el-input v-model="importForm.station" placeholder="请输入站点（必填）" clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item>
          <template #label>
            <span class="form-label"><i class="fas fa-toggle-on"></i> 覆盖模式</span>
          </template>
          <el-switch v-model="importForm.cover" active-text="开启" inactive-text="关闭" />
          <div style="margin-top: 8px; font-size: 12px; color: var(--text-secondary);">
            开启后将先清空该机种+站点的旧数据，再导入新数据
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
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { UploadInstance, UploadProps, UploadRawFile } from 'element-plus'
import {
  getIctStandards, exportIctStandards, importIctStandards,
  getIctFilters, deleteIctStandards,
} from '@/api/ICT'
import { downloadBlob } from '@/api/request'
import PermissionButton from '@/components/base/PermissionButton.vue'
import { useUserInformationStore } from '@/stores/UserInformation'

const userStore = useUserInformationStore()

// 2 档起可上传维护标准，3 档才能删除
const canEdit = computed(() => userStore.can('ict', 2))
const canDelete = computed(() => userStore.can('ict', 3))

// 筛选条件
const filterModel = ref('')
const filterStation = ref('')
const stationOptions = ref<string[]>([])

// 筛选项加载状态
const filtersLoaded = ref(true)

// 分页与数据
const currentPage = ref(1)
const pageSize = ref(50)
const totalCount = ref(0)
const tableData = ref<Record<string, unknown>[]>([])
const tableHeaders = ref<string[]>([])
const loading = ref(false)

// 是否已执行过查询
const hasSearched = ref(false)

// 最近一次查询条件快照：分页/导出/删除都以它为准，避免输入框改动后错查错删
const lastQuery = ref<{ model: string; station: string } | null>(null)

// 导入相关
const importDialogVisible = ref(false)
const importing = ref(false)
const importUploadRef = ref<UploadInstance>()
const importFile = ref<File | null>(null)
const MAX_IMPORT_FILE_SIZE = 20 * 1024 * 1024
const importForm = ref({
  model: '',
  station: '',
  cover: false,
})

// 导出状态
const exporting = ref(false)

// 加载筛选项（站点列表，从 /ict/filters 获取）
async function loadFilterOptions() {
  try {
    const res = await getIctFilters()
    stationOptions.value = res.stations ?? []
    filtersLoaded.value = true
  } catch (error) {
    console.error('加载筛选项失败:', error)
    filtersLoaded.value = false
    ElMessage.warning('筛选项加载失败，可在上方点击重试')
  }
}

// 加载数据（有查询快照时按快照取数，保证翻页与查询条件一致）
async function loadData() {
  loading.value = true
  const query = lastQuery.value
  try {
    const params: Record<string, any> = {
      page_number: currentPage.value,
      page_size: pageSize.value,
    }
    if (query) {
      params.model = query.model
      params.station = query.station
    }

    const res = await getIctStandards(params)
    tableData.value = res.items ?? []
    totalCount.value = res.total ?? 0

    // 从第一条记录提取动态列头（排除 MODEL 和 STATION）
    if (tableData.value.length > 0) {
      const firstRow = tableData.value[0]
      const keys = firstRow ? Object.keys(firstRow) : []
      tableHeaders.value = keys.filter((k) => k !== 'MODEL' && k !== 'STATION')
    } else {
      tableHeaders.value = []
    }
  } catch (error) {
    console.error('加载数据失败:', error)
    ElMessage.error('加载 ICT 标准数据失败')
    tableData.value = []
    totalCount.value = 0
  } finally {
    loading.value = false
  }
}

// 查询（机种 + 站点必填）
function handleSearch() {
  if (!filterModel.value.trim()) {
    ElMessage.warning('请输入机种名称')
    return
  }
  if (!filterStation.value) {
    ElMessage.warning('请选择站点')
    return
  }
  currentPage.value = 1
  hasSearched.value = true
  lastQuery.value = { model: filterModel.value.trim(), station: filterStation.value }
  loadData()
}

// 重置
function handleClear() {
  filterModel.value = ''
  filterStation.value = ''
  lastQuery.value = null
  currentPage.value = 1
  hasSearched.value = false
  tableData.value = []
  totalCount.value = 0
  tableHeaders.value = []
}

// 分页大小改变
function handleSizeChange() {
  currentPage.value = 1
  loadData()
}

// 导出
async function handleExport() {
  exporting.value = true
  try {
    const response = await exportIctStandards(
      lastQuery.value?.model,
      lastQuery.value?.station,
    )
    downloadBlob(response, 'ict_standards.xlsx')
    ElMessage.success('导出成功')
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败')
  } finally {
    exporting.value = false
  }
}

// 导入相关函数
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
  importForm.value.model = ''
  importForm.value.station = ''
  importForm.value.cover = false
}

function formatSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`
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
  if (!importForm.value.model.trim() || !importForm.value.station.trim()) {
    ElMessage.warning('请填写机种和站点')
    return
  }
  if (!userStore.userID.trim()) {
    ElMessage.warning('未获取到登录用户工号，请重新登录')
    return
  }

  importing.value = true
  try {
    const res = await importIctStandards(
      importFile.value,
      userStore.userID.trim(),
      importForm.value.model.trim(),
      importForm.value.station.trim(),
      importForm.value.cover,
    )
    ElMessage.success(`导入成功，共导入 ${res.imported} 条记录`)
    importDialogVisible.value = false
    loadData()
    loadFilterOptions()
  } catch (error) {
    console.error('导入失败:', error)
    ElMessage.error('导入失败')
  } finally {
    importing.value = false
  }
}

// 删除当前机种+站点的全部标准数据（通常用于机种停产下线；
// 只想调整部分数据时请使用「上传维护」的覆盖模式）
const DELETE_CONFIRM_DELAY_MS = 5000

async function handleDelete() {
  const query = lastQuery.value
  if (!query || totalCount.value === 0) return

  const openedAt = Date.now()
  try {
    await ElMessageBox.confirm(
      `即将删除机种 ${query.model}（站点 ${query.station}）的全部 ICT 标准数据，删除后无法恢复。`
      + `为防止误操作，确认框打开 ${DELETE_CONFIRM_DELAY_MS / 1000} 秒后「确定删除全部」才会生效。`
      + '如只需调整部分数据，请改用「上传维护」的覆盖模式。',
      '危险操作确认',
      {
        confirmButtonText: '确定删除全部',
        cancelButtonText: '取消',
        type: 'warning',
        closeOnClickModal: false,
        distinguishCancelAndClose: true,
        beforeClose: (action, _instance, done) => {
          if (action !== 'confirm') {
            done()
            return
          }
          const remain = DELETE_CONFIRM_DELAY_MS - (Date.now() - openedAt)
          if (remain > 0) {
            ElMessage.warning(`请仔细核对后等待倒计时结束再确认（约 ${Math.ceil(remain / 1000)} 秒）`)
            return
          }
          done()
        },
      },
    )

    const res = await deleteIctStandards(query.model, query.station, userStore.userID)
    ElMessage.success(`删除成功，共删除 ${res.removed} 条记录`)
    loadData()
    loadFilterOptions()
  } catch (error) {
    if (error !== 'cancel' && error !== 'close') {
      console.error('删除失败:', error)
      ElMessage.error('删除失败')
    }
  }
}

onMounted(() => {
  loadFilterOptions()
})
</script>
