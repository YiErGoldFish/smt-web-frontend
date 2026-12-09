<style lang="css" scoped>
/* 页面根容器：与知识库一致的渐变背景 */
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

/* 查询提示区域 */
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

/* 标签行：左标题 + 右侧「导入 txt」按钮 */
.filter-label-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
}

.filter-label-line :deep(.el-upload) {
  display: inline-flex;
  align-items: center;
}

.filter-btn {
  display: flex;
  align-items: flex-end;
}

/* 筛选输入框统一风格 */
.filter-item :deep(.el-input__wrapper),
.filter-item :deep(.el-textarea__inner) {
  border-radius: var(--radius-md);
  box-shadow: none;
  border: 1px solid var(--divider-gray);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.filter-item :deep(.el-input__wrapper:hover),
.filter-item :deep(.el-textarea__inner:hover) {
  border-color: var(--primary-color);
}

.filter-item :deep(.el-input__wrapper.is-focus),
.filter-item :deep(.el-textarea__inner:focus) {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
}

/* 主内容卡片 */
.card-show {
  width: 100%;
  height: calc(100vh - 260px);
  min-height: 400px;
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

.pack-job-alert {
  margin-top: var(--spacing-3);
}

.pack-job-alert+.pack-job-alert {
  margin-top: var(--spacing-2);
}

/* 表格容器 */
.table-show {
  width: 100%;
  flex: 1;
  overflow: auto;
  min-height: 0;
  margin-top: var(--spacing-4);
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

/* 分页区域 */
.foot-show {
  width: 100%;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--spacing-4) 0 0;
  margin-top: var(--spacing-4);
  border-top: 1px solid var(--divider-gray);
}

:deep(.el-pagination) {
  padding: 0;
}

/* 表格内链接样式 */
.file-link {
  color: var(--primary-color);
  cursor: pointer;
  transition: color var(--transition-fast) var(--ease-in-out);
}

.file-link:hover {
  color: var(--primary-dark);
  text-decoration: underline;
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
</style>

<template>
  <div class="common-layout">
    <!-- 筛选区域 -->
    <div class="filter-card" data-tour="inquire-filters">
      <div class="filter-title">
        <i class="fas fa-filter"></i>
        查询条件
        <span v-if="!filtersLoaded" class="retry-hint" @click="loadFilters">
          <i class="fas fa-rotate-right"></i> 筛选项加载失败，点击重试
        </span>
      </div>
      <div class="filter-row">
        <div class="filter-item">
          <div class="filter-label-line">
            <span>ID查询（支持批量，每行一个）</span>
            <el-upload ref="idUploadRef" :auto-upload="false" :show-file-list="false" :disabled="importingIds"
              accept=".txt,.csv" :on-change="handleIdFileChange">
              <el-button link type="primary" size="small" :loading="importingIds">
                <i class="fas fa-file-arrow-up"></i>&nbsp;导入 txt
              </el-button>
            </el-upload>
          </div>
          <el-input v-model="queryId"
            placeholder="输入LOTID，每行一个&#10;例如：&#10;GX5976ABT3624007L04710&#10;GX5976ABT3624007L04711" clearable
            type="textarea" :rows="2" />
        </div>
        <div class="filter-item">
          <span>日期范围</span>
          <el-date-picker type="daterange" range-separator="到" start-placeholder="开始日期" end-placeholder="结束日期"
            v-model="dateRange" value-format="YYYY-MM-DD" style="width: 100%" />
        </div>
        <div class="filter-item">
          <span>站点</span>
          <el-select v-model="station" placeholder="全部站点" clearable style="width: 100%">
            <el-option v-for="item in stationOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </div>
        <div class="filter-item">
          <span>文件类型</span>
          <el-select v-model="fileType" placeholder="全部类型" clearable style="width: 100%">
            <el-option v-for="item in fileTypeOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </div>
        <div class="filter-btn" data-tour="inquire-search">
          <el-button type="primary" round @click="handleSearch">
            <i class="fas fa-magnifying-glass"></i>&nbsp;查询
          </el-button>
        </div>
      </div>
    </div>

    <!-- 查询提示与结果区域（二者互斥显示，外层容器常驻供页面引导锚定） -->
    <div class="result-zone" data-tour="inquire-results">
      <!-- 查询提示（未查询时显示） -->
      <div v-if="!hasSearched" class="tips-card">
      <div class="tips-title">
        <i class="fas fa-lightbulb"></i>
        查询提示
      </div>
      <div class="tips-list">
        <div class="tip-item">
          <div class="tip-icon">
            <i class="fas fa-barcode"></i>
          </div>
          <div class="tip-content">
            <h4>LOTID 精确查询</h4>
            <p>输入 LOTID 可精确匹配对应记录，支持多行输入批量查询</p>
          </div>
          <span class="tip-tag">最常用</span>
        </div>
        <div class="tip-item">
          <div class="tip-icon">
            <i class="fa-solid fa-calendar"></i>
          </div>
          <div class="tip-content">
            <h4>日期范围查询</h4>
            <p>选择起止日期，筛选指定时间段内的所有记录</p>
          </div>
        </div>
        <div class="tip-item">
          <div class="tip-icon">
            <i class="fas fa-layer-group"></i>
          </div>
          <div class="tip-content">
            <h4>多条件联合查询</h4>
            <p>日期 + 站点 + 文件类型组合筛选，条件越多结果越精准</p>
          </div>
          <span class="tip-tag">推荐</span>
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
          <span v-if="selectedRows.length > 0">，已选 <strong>{{ selectedRows.length }}</strong> 项</span>
        </div>
        <div class="button-group">
          <PermissionButton :allowed="canBatchDownload" module="inquire" :level="2" type="success" round
            :disabled="selectedRows.length === 0 || hasActivePackJob" :loading="downloading"
            @click="handleDownloadSelected">
            <i class="fas fa-download"></i>&nbsp;下载选中项（{{ selectedRows.length }}）
          </PermissionButton>
          <PermissionButton :allowed="canBatchDownload" module="inquire" :level="2" type="primary" round
            :disabled="totalCount === 0 || hasActivePackJob" :loading="downloading"
            @click="handleDownloadAll">
            <i class="fas fa-file-zipper"></i>&nbsp;一键全部下载（{{ totalCount }}）
          </PermissionButton>
        </div>
      </div>

      <!-- 后台打包常驻提示：防止用户以为没反应而重复点击 -->
      <el-alert v-for="job in activePackJobs" :key="job.job_id" class="pack-job-alert" type="info" :closable="false"
        show-icon>
        <template #title>
          数据量较大，已转后台打包（{{ job.packed_files }}/{{ job.total_files }}），请勿重复点击；完成后消息中心会通知您下载，留在本页则就绪时自动下载
        </template>
      </el-alert>

      <!-- 加载状态 -->
      <div v-if="loading" class="loading-state">
        <el-icon class="is-loading" :size="32">
          <Loading />
        </el-icon>
      </div>

      <!-- 空状态 -->
      <div v-else-if="tableData.length === 0" class="empty-state">
        <i class="fas fa-folder-open"></i>
        <p>{{ hasSearched ? '暂无查询结果，请调整条件后重新查询' : '请输入查询条件后点击查询按钮' }}</p>
      </div>

      <!-- 数据表格 -->
      <div v-else class="table-show">
        <el-table :data="tableData" style="width: 100%" stripe table-layout="auto"
          @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="50" />
          <el-table-column prop="LOTID" label="ID" min-width="120" />
          <el-table-column prop="WORKDATE" label="日期" min-width="120" />
          <el-table-column prop="STATION" label="站点" min-width="100" />
          <el-table-column prop="TYPE" label="文件类型" min-width="100" />
          <el-table-column label="路径地址" min-width="200">
            <template #default="{ row }">
              <a class="file-link" @click="previewFile(row.NETPATH)" :title="row.NETPATH">{{
                row.NETPATH }}</a>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 分页 -->
      <div v-if="totalCount > 0" class="foot-show">
        <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :total="totalCount"
          :page-sizes="[50, 100, 200, 300]" layout="total,sizes,prev,pager,next,jumper" @current-change="handlePageChange"
          @size-change="handleSizeChange" />
      </div>
    </div>
    </div>

    <!-- 统一文件预览弹窗 -->
    <FilePreviewDialog ref="filePreviewRef" />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Search, Loading } from '@element-plus/icons-vue'
import { ElMessage, ElNotification } from 'element-plus'
import type { UploadFile } from 'element-plus'
import type { AxiosResponse } from 'axios'
import type { information_record } from '@/types/inquire'
import { searchInquiryList, getInquiryFilters, getFile, getPackJob, parseInquiryIdFile, type PackJobCreated } from '@/api/Inquire'
import { downloadBlob } from '@/api/request'
import { downloadWithProgress } from '@/utils/downloadWithProgress'
import { downloadPackJobWithProgress } from '@/utils/packJobDownload'
import FilePreviewDialog from '@/components/common/FilePreviewDialog.vue'
import PermissionButton from '@/components/base/PermissionButton.vue'
import { detectPreviewKind } from '@/utils/filePreview'
import { useUserInformationStore } from '@/stores/UserInformation'

// 批量下载是「一键查询」2 档动作，查询与单个预览只要 1 档；灰度期 can() 恒为 true
const userStore = useUserInformationStore()
const canBatchDownload = computed(() => userStore.can('inquire', 2))

// 查询条件
const queryId = ref('')
const dateRange = ref<[string, string] | null>(null)
const station = ref('')
const fileType = ref('')

// txt 导入：解析后回填输入框，由「查询」按钮统一提交
const idUploadRef = ref<{ clearFiles: () => void }>()
const importingIds = ref(false)

// 筛选项（从后端动态获取）
const stationOptions = ref<string[]>([])
const fileTypeOptions = ref<string[]>([])

// 分页与数据
const currentPage = ref(1)
const pageSize = ref(50)
const totalCount = ref(0)
const tableData = ref<information_record[]>([])
const loading = ref(false)

// 筛选项加载状态
const filtersLoaded = ref(true)

// 是否已执行过查询
const hasSearched = ref(false)

// 选中项与下载状态
const selectedRows = ref<information_record[]>([])
const downloading = ref(false)

// 进行中的后台打包任务：页面常驻提示并禁用下载按钮，防止用户重复点击
interface ActivePackJob {
  job_id: string
  total_files: number
  packed_files: number
}
const activePackJobs = ref<ActivePackJob[]>([])
const hasActivePackJob = computed(() => activePackJobs.value.length > 0)

function removeActivePackJob(jobId: string) {
  activePackJobs.value = activePackJobs.value.filter((j) => j.job_id !== jobId)
}

// 加载筛选项（站点、文件类型）
async function loadFilters() {
  try {
    const res = await getInquiryFilters()
    stationOptions.value = res.site_types ?? []
    fileTypeOptions.value = res.file_types ?? []
    filtersLoaded.value = true
  } catch (error) {
    console.error('加载筛选项失败:', error)
    filtersLoaded.value = false
    ElMessage.warning('筛选项加载失败，可在上方点击重试')
  }
}

// 查询条件快照：以最近一次成功查询的条件为准，
// 保证一键全部下载的范围与页面展示的结果集严格一致（不受查询后未提交的输入修改影响）
const lastQueryConditions = ref<Record<string, any>>({})

// 构造当前查询条件（不含分页），查询与一键全部下载共用
function buildQueryConditions(): Record<string, any> {
  const params: Record<string, any> = {}
  if (queryId.value.trim()) {
    // 批量 LOTID：按换行/逗号分隔，后端用 IN 查询
    const lotids = queryId.value.split(/[\n\r,]+/).map((s) => s.trim()).filter(Boolean)
    params.id = lotids.join(',')
  }
  if (dateRange.value) {
    params.btime = dateRange.value[0]
    params.etime = dateRange.value[1]
  }
  if (station.value) params.station = station.value
  if (fileType.value) params.type = fileType.value
  return params
}

// 请求序号：快速翻页/查询时只认最后一次响应，旧响应不得覆盖新结果
let loadSeq = 0

// 加载查询数据：传 conditions 表示新查询（成功后记为快照）；
// 不传则沿用快照，保证翻页范围与已展示的结果集一致
async function loadData(conditions?: Record<string, any>) {
  const seq = ++loadSeq
  loading.value = true
  try {
    const query = conditions ?? lastQueryConditions.value
    const params: Record<string, any> = {
      page_number: currentPage.value,
      page_size: pageSize.value,
      ...query,
    }
    const res = await searchInquiryList(params)
    if (seq !== loadSeq) return
    tableData.value = res.items ?? []
    totalCount.value = res.total ?? 0
    if (conditions) lastQueryConditions.value = conditions
  } catch (error) {
    if (seq !== loadSeq) return
    console.error('查询失败:', error)
    ElMessage.error('查询失败，请重试')
    tableData.value = []
    totalCount.value = 0
  } finally {
    if (seq === loadSeq) loading.value = false
  }
}

// 查询按钮
function handleSearch() {
  currentPage.value = 1
  hasSearched.value = true
  loadData(buildQueryConditions())
}

// 导入 txt/csv：解析后回填输入框，不在文件选中时直接发起查询
async function handleIdFileChange(uploadFile: UploadFile) {
  const file = uploadFile.raw
  // 清空选择记录，允许重复选择同一个文件
  idUploadRef.value?.clearFiles()
  if (!file) return
  importingIds.value = true
  try {
    const data = await parseInquiryIdFile(file)
    queryId.value = data.ids.join('\n')
    ElMessage.success(`已从文件读取 ${data.count} 个 ID，点击「查询」开始检索`)
  } catch (error) {
    const message = (error as { response?: { data?: { message?: string } } }).response?.data?.message
    ElMessage.error(message || '文件解析失败，请确认文件为 .txt/.csv 且编码为 UTF-8 或 GBK')
  } finally {
    importingIds.value = false
  }
}

// 翻页：沿用查询快照，不重新读取输入框
function handlePageChange() {
  loadData()
}

// 分页大小改变
function handleSizeChange() {
  currentPage.value = 1
  loadData()
}

// 表格选中变化
function handleSelectionChange(rows: information_record[]) {
  selectedRows.value = rows
}

// 统一预览弹窗引用
const filePreviewRef = ref<InstanceType<typeof FilePreviewDialog>>()

// 路径列点击：可预览类型弹窗预览（download=false），否则回退下载
function previewFile(filePath: string) {
  const filename = filePath.split(/[\\/]/).pop() || filePath
  const kind = detectPreviewKind(filename)
  if (kind === 'unsupported') {
    downloadFile(filePath)
    return
  }
  filePreviewRef.value?.open({
    filename,
    kind,
    loader: (signal) => getFile(filePath, false, { signal }).then((r) => r.data),
    download: () => downloadFile(filePath),
  })
}

// 下载单个文件（从路径提取文件名，走附件下载）
async function downloadFile(filePath: string) {
  try {
    const response = await getFile(filePath, true)
    // 从 UNC 路径末尾提取文件名作为 fallback
    const fallbackName = filePath.split(/[\\/]/).pop() || 'download'
    downloadBlob(response, fallbackName)
  } catch (error) {
    console.error('下载失败:', error)
    ElMessage.error('文件下载失败')
  }
}

// 批量打包下载：小批量直接流式收 ZIP；超阈值后端返回 202 转后台任务。
// 不用 axios 是因为它有总时长硬上限（原 120s），大批量打包会被客户端自弃；
// fetch 流式无总时长限制，且能边收边报进度。
async function batchDownloadRequest(url: string, body: object, fallbackName: string) {
  const response = await fetch(`${import.meta.env.VITE_API_URL}${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${userStore.access_token}`,
    },
    body: JSON.stringify(body),
  })
  if (response.status === 202) {
    const body = await response.json()
    const job = body.data as PackJobCreated
    activePackJobs.value.push({ job_id: job.job_id, total_files: job.total_files, packed_files: 0 })
    ElNotification({
      title: '已转后台打包，无需重复点击',
      message: `共 ${job.total_files} 个文件，正在后台打包，请放心继续其他操作；完成后消息中心会通知下载，留在本页则就绪时自动下载。`,
      type: 'success',
      duration: 8000,
    })
    watchPackJob(job.job_id)
    return
  }
  if (!response.ok || !response.body) {
    // 失败时后端返回信封 JSON，读出 message 透出真实原因
    let message = `下载失败（HTTP ${response.status}）`
    try {
      const body = await response.json()
      if (body?.message) message = body.message
    } catch {
      /* 非 JSON 响应，保留默认提示 */
    }
    ElMessage.error(message)
    return
  }
  await downloadWithProgress(async (onProgress) => {
    const reader = response.body!.getReader()
    const chunks: Uint8Array[] = []
    let loaded = 0
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      chunks.push(value)
      loaded += value.length
      onProgress(loaded, 0)
    }
    const blob = new Blob(chunks as unknown as BlobPart[], { type: 'application/zip' })
    // 组装成 downloadBlob 需要的最小响应形状（data + content-disposition 头）
    return {
      data: blob,
      headers: { 'content-disposition': response.headers.get('content-disposition') ?? '' },
    } as unknown as AxiosResponse
  }, fallbackName)
}

// 按显式路径列表批量下载（下载选中项）
async function batchDownloadWithProgress(paths: string[], fallbackName: string) {
  return batchDownloadRequest('/files/batch-download', { paths }, fallbackName)
}

// 后台打包任务轮询：留在本页时就绪自动下载；离开页面/超时则靠消息中心通知兜底
const packPollTimers = new Map<string, number>()
const PACK_POLL_TIMEOUT_MS = 30 * 60 * 1000

function stopPackPoll(jobId: string) {
  const timer = packPollTimers.get(jobId)
  if (timer !== undefined) {
    clearInterval(timer)
    packPollTimers.delete(jobId)
  }
}

function watchPackJob(jobId: string) {
  const startedAt = Date.now()
  const timer = window.setInterval(async () => {
    if (Date.now() - startedAt > PACK_POLL_TIMEOUT_MS) {
      stopPackPoll(jobId)
      removeActivePackJob(jobId)
      ElNotification({
        title: '打包仍在后台进行',
        message: '本页停止跟踪进度，完成后消息中心会通知您下载。',
        type: 'info',
        duration: 8000,
      })
      return
    }
    try {
      const job = await getPackJob(jobId)
      const active = activePackJobs.value.find((j) => j.job_id === jobId)
      if (active) active.packed_files = job.packed_files
      if (job.status === 'ready') {
        stopPackPoll(jobId)
        removeActivePackJob(jobId)
        ElNotification({ title: '打包完成', message: '即将自动开始下载…', type: 'success', duration: 4000 })
        await downloadPackJobWithProgress(jobId, job.zip_name)
      } else if (job.status === 'failed') {
        stopPackPoll(jobId)
        removeActivePackJob(jobId)
        ElMessage.error(`后台打包失败：${job.error || '未知错误'}`)
      }
    } catch {
      /* 网络抖动不打断轮询，消息中心通知兜底 */
    }
  }, 3000)
  packPollTimers.set(jobId, timer)
}

onUnmounted(() => {
  for (const timer of packPollTimers.values()) clearInterval(timer)
  packPollTimers.clear()
})

// 下载选中项（批量打包）
async function handleDownloadSelected() {
  if (selectedRows.value.length === 0) return
  const paths = selectedRows.value.map((row) => row.NETPATH)
  downloading.value = true
  try {
    await batchDownloadWithProgress(paths, `batch_files_${Date.now()}.zip`)
  } finally {
    downloading.value = false
  }
}

// 一键全部下载：把最近一次查询的条件交给后端，打包全部命中记录的文件，
// 范围与查询结果一致，不受当前页/每页条数影响
async function handleDownloadAll() {
  if (totalCount.value === 0) return
  downloading.value = true
  try {
    await batchDownloadRequest('/files/batch-download-by-query', lastQueryConditions.value, `batch_files_${Date.now()}.zip`)
  } finally {
    downloading.value = false
  }
}

onMounted(() => {
  loadFilters()
})
</script>
