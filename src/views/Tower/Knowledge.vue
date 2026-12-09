<style lang="css" scoped>
/* 页面根容器：使用微妙的渐变背景建立空间深度 */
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

/* 主内容区域：调整间距与层级 */
:deep(.el-main) {
  height: max-content;
  padding: 0 var(--spacing-4) 0 0;
  z-index: 1;
}

/* 文件列表容器：卡片化设计 */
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

.file-list {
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

/* 分页区域：与列表拉开间距，增加容器感 */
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

/* ===== 上传弹窗：与页面卡片风格保持一致 ===== */
:deep(.el-dialog) {
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-xl);
  overflow: hidden;
}

/* 弹窗头部：图标 + 标题 + 副标题 */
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

/* 弹窗主体 */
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

/* 拖拽上传区 */
.upload-dragger :deep(.el-upload) {
  width: 100%;
}

.upload-dragger :deep(.el-upload-dragger) {
  width: 100%;
  padding: var(--spacing-8) var(--spacing-4);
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

.selected-file :deep(.el-button) {
  transition: all var(--transition-fast) var(--ease-in-out);
}

.selected-file :deep(.el-button:hover) {
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

/* 分类输入框 */
.class-input :deep(.el-input__wrapper) {
  border-radius: var(--radius-md);
  box-shadow: none;
  border: 1px solid var(--divider-gray);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.class-input :deep(.el-input__wrapper:hover) {
  border-color: var(--primary-color);
}

.class-input :deep(.el-input__wrapper.is-focus) {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

/* 通知本科室 */
.notify-section {
  width: 100%;
}

.notify-tip {
  margin: var(--spacing-1) 0 0 24px;
  font-size: var(--font-size-xs);
  line-height: 1.6;
  color: var(--text-secondary);
}

/* 弹窗底部按钮区 */
:deep(.el-dialog__footer) {
  padding: var(--spacing-4) var(--spacing-6) var(--spacing-5);
  border-top: 1px solid var(--divider-gray);
}

/* 上传进度区 */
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

/* 创建 Markdown 对话框样式 */
.create-textarea :deep(.el-textarea__inner) {
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  line-height: 1.6;
}

.create-tip {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  margin-top: var(--spacing-2);
}

.create-tip i {
  color: var(--primary-color);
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
      <el-main style="height: 100%; width: 100%">
        <div class="card-show" data-tour="knowledge-list">
          <!-- 工具栏：检索 + 排序 -->
          <div class="toolbar" data-tour="knowledge-toolbar">
            <el-input
              class="search-box"
              v-model="searchKeyword"
              placeholder="搜索文件名…"
              :prefix-icon="Search"
              clearable
              @clear="handleSearchClear"
              @keyup.enter="handleSearch"
            />
            <div class="sort-area">
              <span class="sort-label">排序</span>
              <el-select v-model="sortKey" @change="handleSortChange" :teleported="false">
                <el-option label="最新上传" value="time-desc" />
                <el-option label="最早上传" value="time-asc" />
                <el-option label="文件名 A-Z" value="name-asc" />
                <el-option label="文件名 Z-A" value="name-desc" />
                <el-option label="文件大小 ↓" value="size-desc" />
                <el-option label="文件大小 ↑" value="size-asc" />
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
          <div v-else-if="displayedFiles.length === 0" class="empty-state">
            <i class="fas fa-folder-open"></i>
            <p>{{ searchKeyword ? '未找到匹配的文件' : '暂无文件' }}</p>
            <PermissionButton v-if="!searchKeyword" :allowed="canUpload" module="knowledge" :level="2" type="primary" @click="handleUpload">上传文件</PermissionButton>
            <el-button v-else @click="handleSearchClear">清除搜索</el-button>
          </div>
          <!-- 文件列表 -->
          <div v-else class="file-list">
            <KnowledgeItem
              v-for="file in displayedFiles"
              :key="file.file_id"
              v-bind="file"
              :showEdit="activeIndex === 'user'"
              @deleted="handleFileDeleted"
              @preview="handleFilePreview"
              @stream-download="handleStreamDownload"
            />
          </div>
        </div>
        <div class="foot-show">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :total="totalCount"
            :page-sizes="[50, 100, 200, 300]"
            layout="total,sizes,prev,pager,next,jumper"
            @current-change="loadFiles"
            @size-change="handleSizeChange"
          />
        </div>
      </el-main>
      <el-aside class="layout-aside" width="250px">
        <SideCard
          :lastUpdate="lastUpdate"
          @menu-change="handleMenuChange"
          @upload="handleUpload"
          @create="handleCreate"
          @refresh="handleRefresh"
        />
      </el-aside>
    </el-container>

    <!-- 上传对话框 -->
    <el-dialog v-model="uploadDialogVisible" width="min(520px, 92vw)" @closed="handleDialogClosed">
      <template #header>
        <div class="dialog-header">
          <div class="dialog-header-icon">
            <i class="fas fa-cloud-arrow-up"></i>
          </div>
          <div>
            <h3 class="dialog-title">上传知识文件</h3>
            <p class="dialog-subtitle">文件将上传至知识库，可供团队成员查阅</p>
          </div>
        </div>
      </template>
      <el-form ref="uploadFormRef" :model="uploadForm" :rules="uploadRules" label-position="top">
        <el-form-item>
          <template #label>
            <span class="form-label"><i class="fas fa-file-arrow-up"></i> 选择文件</span>
          </template>
          <!-- 未选文件：拖拽上传区 -->
          <el-upload
            v-if="!uploadFile"
            ref="uploadRef"
            class="upload-dragger"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="handleFileChange"
            :limit="1"
            :on-exceed="handleExceed"
            drag
          >
            <div class="upload-placeholder">
              <div class="upload-icon-circle">
                <i class="fas fa-cloud-arrow-up"></i>
              </div>
              <div class="upload-text">将文件拖到此处，或<em>点击选择</em></div>
              <div class="upload-tip">单文件最大 2GB；超过 20MB 自动分片上传</div>
              <div class="upload-tip">
                支持格式：Word、Excel、PPT、PDF、TXT、Markdown、ZIP、7Z 等常见文件格式
              </div>
            </div>
          </el-upload>
          <!-- 已选文件：预览卡片 -->
          <div v-else class="selected-file">
            <div class="file-icon">
              <i :class="selectedFileIcon"></i>
            </div>
            <div class="selected-file-info">
              <h4 :title="uploadFile.name">{{ uploadFile.name }}</h4>
              <span
                >{{ formatSize(uploadFile.size)
                }}<template v-if="useChunkUpload"> · 将分片上传</template></span
              >
            </div>
            <el-button round @click="clearSelectedFile" title="移除重选" :disabled="uploading">
              <i class="fas fa-xmark"></i>
            </el-button>
          </div>
        </el-form-item>
        <el-form-item prop="file_class">
          <template #label>
            <span class="form-label"><i class="fas fa-tag"></i> 文件分类</span>
          </template>
          <el-input
            class="class-input"
            v-model="uploadForm.file_class"
            placeholder="请输入文件分类（必填）"
            maxlength="30"
            clearable
          />
        </el-form-item>
        <el-form-item>
          <template #label>
            <span class="form-label"><i class="fas fa-bullhorn"></i> 通知本科室</span>
          </template>
          <div class="notify-section">
            <el-checkbox v-model="uploadForm.notify_section" :disabled="!userStore.section">
              上传后通知本科室成员
            </el-checkbox>
            <p class="notify-tip">
              勾选后会给本科室（{{ userStore.section || '未设置课别' }}）有知识库权限的成员发送站内提醒；
              个人文件建议不勾选。
            </p>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <!-- 上传进度（分片上传时展示） -->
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
        <el-button
          type="primary"
          round
          :loading="uploading"
          :disabled="!uploadFile"
          @click="submitUpload"
        >
          <i v-if="!uploading" class="fas fa-upload"></i>&nbsp;{{
            uploading ? '上传中…' : '确认上传'
          }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 创建 Markdown 知识文档对话框 -->
    <el-dialog v-model="createDialogVisible" width="min(700px, 92vw)" @closed="handleCreateClosed">
      <template #header>
        <div class="dialog-header">
          <div class="dialog-header-icon">
            <i class="fas fa-pen-to-square"></i>
          </div>
          <div>
            <h3 class="dialog-title">创建知识文档</h3>
            <p class="dialog-subtitle">创建一篇 Markdown 格式的知识文档</p>
          </div>
        </div>
      </template>
      <el-form ref="createFormRef" :model="createForm" :rules="createRules" label-position="top">
        <el-form-item prop="filename">
          <template #label>
            <span class="form-label"><i class="fas fa-file-signature"></i> 文档标题</span>
          </template>
          <el-input
            v-model="createForm.filename"
            placeholder="请输入文档标题"
            maxlength="30"
            clearable
          />
        </el-form-item>
        <el-form-item prop="file_class">
          <template #label>
            <span class="form-label"><i class="fas fa-tag"></i> 文档分类</span>
          </template>
          <el-input
            v-model="createForm.file_class"
            placeholder="请输入文档分类（必填）"
            maxlength="30"
            clearable
          />
        </el-form-item>
        <el-form-item prop="content">
          <template #label>
            <span class="form-label"><i class="fas fa-edit"></i> 文档内容</span>
          </template>
          <el-input
            v-model="createForm.content"
            type="textarea"
            :rows="15"
            placeholder="请输入 Markdown 格式的文档内容..."
            class="create-textarea"
          />
          <div class="create-tip">
            <i class="fas fa-info-circle"></i>
            支持 Markdown 语法，包括标题、列表、代码块、表格等
          </div>
        </el-form-item>
        <el-form-item>
          <template #label>
            <span class="form-label"><i class="fas fa-bullhorn"></i> 通知本科室</span>
          </template>
          <div class="notify-section">
            <el-checkbox v-model="createForm.notify_section" :disabled="!userStore.section">
              创建后通知本科室成员
            </el-checkbox>
            <p class="notify-tip">
              勾选后会给本科室（{{ userStore.section || '未设置课别' }}）有知识库权限的成员发送站内提醒；
              个人文档建议不勾选。
            </p>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button round @click="createDialogVisible = false">
          <i class="fas fa-xmark"></i>&nbsp;取消
        </el-button>
        <el-button type="primary" round :loading="creating" @click="submitCreate">
          <i v-if="!creating" class="fas fa-check"></i>&nbsp;{{ creating ? '创建中…' : '确认创建' }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 流式下载进度弹窗 -->
    <StreamDownloadDialog
      ref="streamDownloadRef"
      :file-id="0"
      filename=""
      @close="() => {}"
    />

    <!-- 统一文件预览弹窗 -->
    <FilePreviewDialog ref="filePreviewRef" />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, watch } from 'vue'
import { Loading, Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import type {
  FormInstance,
  FormRules,
  UploadInstance,
  UploadProps,
  UploadRawFile,
} from 'element-plus'
import SideCard from '@/components/knowledge/SideCard.vue'
import PermissionButton from '@/components/base/PermissionButton.vue'
import KnowledgeItem from '@/components/knowledge/KnowledgeItem.vue'
import StreamDownloadDialog from '@/components/knowledge/StreamDownloadDialog.vue'
import FilePreviewDialog from '@/components/common/FilePreviewDialog.vue'
import {
  getKnowledgeFiles,
  uploadKnowledgeFile,
  uploadKnowledgeChunk,
  completeKnowledgeUpload,
  downloadKnowledgeFile,
  downloadKnowledgeFileNative,
} from '@/api/Knowledge'
import type { KnowledgeFile } from '@/api/Knowledge'
import { detectPreviewKind } from '@/utils/filePreview'
import { useUserInformationStore } from '@/stores/UserInformation'

const userStore = useUserInformationStore()

// 上传/新建文件夹是知识库 2 档动作；灰度期 can() 恒为 true
const canUpload = computed(() => userStore.can('knowledge', 2))

// 流式下载弹窗引用
const streamDownloadRef = ref<InstanceType<typeof StreamDownloadDialog>>()
// 统一预览弹窗引用
const filePreviewRef = ref<InstanceType<typeof FilePreviewDialog>>()

// 文件列表数据
const fileList = ref<KnowledgeFile[]>([])
const totalCount = ref(0)
const currentPage = ref(1)
const pageSize = ref(50)
const loading = ref(false)
const activeIndex = ref('all')
// 最后更新时间（取列表首条，供侧边栏展示）
const lastUpdate = ref('')

// 检索与排序
const searchKeyword = ref('')
const sortKey = ref('time-desc')

// 经过搜索过滤 + 排序后的文件列表
const displayedFiles = computed(() => {
  let result = [...fileList.value]

  // 搜索过滤（按文件名模糊匹配）
  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.trim().toLowerCase()
    result = result.filter((f) => f.filename.toLowerCase().includes(keyword))
  }

  // 排序
  switch (sortKey.value) {
    case 'time-desc':
      result.sort(
        (a, b) => new Date(b.upload_time ?? '').getTime() - new Date(a.upload_time ?? '').getTime(),
      )
      break
    case 'time-asc':
      result.sort(
        (a, b) => new Date(a.upload_time ?? '').getTime() - new Date(b.upload_time ?? '').getTime(),
      )
      break
    case 'name-asc':
      result.sort((a, b) => a.filename.localeCompare(b.filename, 'zh-CN'))
      break
    case 'name-desc':
      result.sort((a, b) => b.filename.localeCompare(a.filename, 'zh-CN'))
      break
    case 'size-desc':
      result.sort((a, b) => parseSize(b.size) - parseSize(a.size))
      break
    case 'size-asc':
      result.sort((a, b) => parseSize(a.size) - parseSize(b.size))
      break
  }

  return result
})

// 上传相关
const uploadDialogVisible = ref(false)
const uploading = ref(false)
const uploadRef = ref<UploadInstance>()
const uploadFormRef = ref<FormInstance>()
const uploadFile = ref<File | null>(null)
const uploadForm = ref({
  file_class: '',
  notify_section: false,
})

// 文件大小限制：后端支持最大 2GB；超过 20MB 改用分片上传
const MAX_FILE_SIZE = 2 * 1024 * 1024 * 1024
const CHUNK_THRESHOLD = 20 * 1024 * 1024
const CHUNK_SIZE = 10 * 1024 * 1024

// 表单校验规则：文件分类必填
const uploadRules: FormRules = {
  file_class: [
    { required: true, message: '请填写文件分类', trigger: 'blur' },
    { max: 30, message: '分类不能超过 30 个字符', trigger: 'blur' },
  ],
}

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

// 已选文件的图标 class（按扩展名区分，与列表图标风格一致）
const selectedFileIcon = computed(() => {
  if (!uploadFile.value) return 'fas fa-file'
  const ext = uploadFile.value.name.includes('.')
    ? uploadFile.value.name.split('.').pop()!.toLowerCase()
    : ''
  const iconMap: Record<string, string> = {
    xlsx: 'fas fa-file-excel',
    xls: 'fas fa-file-excel',
    md: 'fab fa-markdown',
    pdf: 'fas fa-file-pdf',
    ppt: 'fas fa-file-powerpoint',
    pptx: 'fas fa-file-powerpoint',
    doc: 'fas fa-file-word',
    docx: 'fas fa-file-word',
    txt: 'fas fa-file-alt',
    zip: 'fas fa-file-archive',
    '7z': 'fas fa-file-archive',
  }
  return iconMap[ext] ?? 'fas fa-file'
})

// 格式化文件大小
function formatSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`
}

// 解析后端已格式化的大小字符串（如 "1.2MB"）为字节数，用于排序
function parseSize(sizeStr: string): number {
  const matched = /^([\d.]+)\s*(GB|MB|KB|B)$/i.exec(sizeStr ?? '')
  if (!matched) return 0
  const factors: Record<string, number> = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3 }
  return parseFloat(matched[1] ?? '0') * (factors[matched[2]?.toUpperCase() ?? 'B'] ?? 1)
}

// 加载文件列表
async function loadFiles() {
  loading.value = true
  try {
    // 菜单索引 → 后端 type 视角参数（all/section/personal）
    const typeMap: Record<string, 'all' | 'section' | 'personal'> = {
      all: 'all',
      section: 'section',
      user: 'personal',
    }
    const res = await getKnowledgeFiles({
      type: typeMap[activeIndex.value] ?? 'all',
      keyword: searchKeyword.value.trim() || undefined,
      page_number: currentPage.value,
      page_size: pageSize.value,
    })
    fileList.value = res.items.map((f) => ({ ...f, upload_time: f.upload_time ?? '' }))
    totalCount.value = res.total
    // 列表按上传时间倒序，首条即最后更新（供侧边栏展示）
    lastUpdate.value = res.items[0]?.upload_time ?? ''
  } catch (error) {
    console.error('加载文件列表失败:', error)
    ElMessage.error('加载文件列表失败')
  } finally {
    loading.value = false
  }
}

// 菜单切换
function handleMenuChange(index: string) {
  activeIndex.value = index
  currentPage.value = 1
  loadFiles()
}

// 分页大小改变
function handleSizeChange() {
  currentPage.value = 1
  loadFiles()
}

// 文件删除后刷新
function handleFileDeleted() {
  loadFiles()
}

// 刷新
function handleRefresh() {
  loadFiles()
}

// 搜索（服务端按文件名模糊匹配，输入停顿 300ms 自动检索）
let searchTimer: number | undefined
watch(searchKeyword, () => {
  if (searchTimer) window.clearTimeout(searchTimer)
  searchTimer = window.setTimeout(() => {
    currentPage.value = 1
    loadFiles()
  }, 300)
})

function handleSearch() {
  if (searchTimer) window.clearTimeout(searchTimer)
  currentPage.value = 1
  loadFiles()
}

function handleSearchClear() {
  searchKeyword.value = ''
  currentPage.value = 1
  loadFiles()
}

// 排序变更
function handleSortChange() {
  // computed 已自动响应
}

// 打开上传对话框
function handleUpload() {
  uploadFile.value = null
  uploadForm.value.file_class = ''
  uploadForm.value.notify_section = false
  uploadDialogVisible.value = true
}

// 文件名校验（与后端规则一致：非空、≤30 字符、无非法字符）
function validateFilename(name: string): string | null {
  if (!name || !name.trim()) return '文件名不能为空'
  if (name.length > 30) return '文件名超过 30 字符上限，请重命名后再上传'
  if (/[/\\:*?"<>|]/.test(name)) return '文件名包含非法字符（/\\:*?"<>|）'
  return null
}

// 文件选择变化：校验大小与文件名后再生效
const handleFileChange: UploadProps['onChange'] = (changedFile) => {
  const rawFile = changedFile.raw as UploadRawFile | undefined
  if (!rawFile) return

  if (rawFile.size > MAX_FILE_SIZE) {
    ElMessage.error(`文件超过 2GB 上限（当前 ${formatSize(rawFile.size)}），请压缩或拆分后再上传`)
    uploadRef.value?.clearFiles()
    return
  }
  const nameError = validateFilename(rawFile.name)
  if (nameError) {
    ElMessage.error(nameError)
    uploadRef.value?.clearFiles()
    return
  }
  uploadFile.value = rawFile
}

// 超出限制：已有文件时替换为新选文件
const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value?.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = Date.now()
  uploadRef.value?.handleStart(file)
}

// 移除已选文件
function clearSelectedFile() {
  uploadRef.value?.clearFiles()
  uploadFile.value = null
}

// 弹窗关闭后重置上传状态
function handleDialogClosed() {
  uploadRef.value?.clearFiles()
  uploadFormRef.value?.resetFields()
  uploadFile.value = null
  uploadForm.value.file_class = ''
  uploadForm.value.notify_section = false
  uploadProgress.value = 0
  uploadedChunks.value = 0
  totalChunks.value = 0
}

// 分片上传：每片 10MB 顺序上传（失败自动重试 2 次），全部完成后合并入库
async function uploadByChunks(
  file: File,
  section: string | undefined,
  file_class: string,
  notify_section: boolean,
) {
  const fileId =
    crypto?.randomUUID?.() ??
    `f${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`
  totalChunks.value = Math.ceil(file.size / CHUNK_SIZE)
  uploadedChunks.value = 0
  uploadProgress.value = 0

  for (let i = 0; i < totalChunks.value; i++) {
    const chunk = file.slice(i * CHUNK_SIZE, Math.min((i + 1) * CHUNK_SIZE, file.size))
    let lastError: unknown = null
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        await uploadKnowledgeChunk(chunk, fileId, i, totalChunks.value)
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
  await completeKnowledgeUpload(fileId, {
    filename: file.name,
    total_chunks: totalChunks.value,
    section,
    file_class,
    notify_section,
  })
}

// 提交上传
async function submitUpload() {
  if (!uploadFile.value) {
    ElMessage.warning('请选择文件')
    return
  }

  // 分类必填卡关：表单校验不通过不发起上传
  const valid = await uploadFormRef.value?.validate().catch(() => false)
  if (!valid) {
    ElMessage.warning('请先填写文件分类')
    return
  }

  const file = uploadFile.value
  const section = userStore.section || undefined
  const file_class = uploadForm.value.file_class.trim()
  const notify_section = uploadForm.value.notify_section

  uploading.value = true
  uploadProgress.value = 0
  try {
    if (file.size > CHUNK_THRESHOLD) {
      // 大文件：分片上传
      await uploadByChunks(file, section, file_class, notify_section)
    } else {
      // 小文件：整体上传，用上传进度事件反馈
      await uploadKnowledgeFile(file, { section, file_class, notify_section }, (progress) => {
        uploadProgress.value = progress
      })
    }
    ElMessage.success('上传成功')
    uploadDialogVisible.value = false
    loadFiles()
  } catch (error) {
    console.error('上传失败:', error)
    ElMessage.error('上传失败，请重试')
  } finally {
    uploading.value = false
  }
}

// ===== 文件预览 =====
// 打开统一预览弹窗（原地预览；弹窗内可再「在独立页打开」跳全屏页）
function handleFilePreview(data: { file_id: number; filename: string; filetype: string }) {
  filePreviewRef.value?.open({
    filename: data.filename,
    kind: detectPreviewKind(data.filename),
    loader: (signal) => downloadKnowledgeFile(data.file_id, { signal }).then((r) => r.data),
    download: () => downloadKnowledgeFileNative(data.file_id),
  })
}

// ===== 流式下载 =====
function handleStreamDownload(data: { file_id: number; filename: string }) {
  streamDownloadRef.value?.open(data.file_id, data.filename)
}

// ===== 创建 Markdown 知识文档 =====
const createDialogVisible = ref(false)
const creating = ref(false)
const createFormRef = ref<FormInstance>()
const createForm = ref({
  filename: '',
  file_class: '',
  content: '',
  notify_section: false,
})

const createRules: FormRules = {
  filename: [
    { required: true, message: '请输入文档标题', trigger: 'blur' },
    {
      // 标题会自动补 .md 后缀，校验的是最终文件名（含后缀，≤30 字符）
      validator: (_rule, value, callback) => {
        const title = String(value ?? '').trim()
        if (!title) return callback()
        const finalName = title.toLowerCase().endsWith('.md') ? title : `${title}.md`
        const error = validateFilename(finalName)
        callback(error ? new Error(error) : undefined)
      },
      trigger: 'blur',
    },
  ],
  file_class: [
    { required: true, message: '请填写文档分类', trigger: 'blur' },
    { max: 30, message: '分类不能超过 30 个字符', trigger: 'blur' },
  ],
  content: [{ required: true, message: '请输入文档内容', trigger: 'blur' }],
}

// 打开创建对话框
function handleCreate() {
  createForm.value = {
    filename: '',
    file_class: '',
    content: '',
    notify_section: false,
  }
  createDialogVisible.value = true
}

// 创建对话框关闭后重置
function handleCreateClosed() {
  createFormRef.value?.resetFields()
  createForm.value = {
    filename: '',
    file_class: '',
    content: '',
    notify_section: false,
  }
}

// 提交创建 Markdown 文档
async function submitCreate() {
  if (!createFormRef.value) return
  const valid = await createFormRef.value.validate().catch(() => false)
  if (!valid) return

  creating.value = true
  try {
    const f = createForm.value
    const title = f.filename.trim().replace(/\.md$/i, '')
    const filename = `${title}.md`
    // 以最终文件名（含 .md）做长度与非法字符校验，避免后端 400
    const nameError = validateFilename(filename)
    if (nameError) {
      ElMessage.error(nameError)
      return
    }

    // 创建 Markdown 内容
    const markdownContent = `# ${title}\n\n${f.content}`

    // 创建 Blob 对象
    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' })
    const file = new File([blob], filename, { type: 'text/markdown' })

    // 调用上传接口
    await uploadKnowledgeFile(file, {
      section: userStore.section || undefined,
      file_class: f.file_class.trim(),
      notify_section: f.notify_section,
    })

    ElMessage.success('创建成功')
    createDialogVisible.value = false
    loadFiles()
  } catch (error) {
    console.error('创建失败:', error)
    // 透出后端的具体校验信息（重名、超长等），拿不到再兜底
    ElMessage.error(error instanceof Error && error.message ? error.message : '创建失败，请重试')
  } finally {
    creating.value = false
  }
}

onMounted(() => {
  loadFiles()
})
</script>
