<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { checkApi, type CheckTemplate, type ImageMetadata, type Step, type TemplateVersion } from '@/api/Check'
import CheckImages from './CheckImages.vue'
import PermissionButton from '@/components/base/PermissionButton.vue'
import { confirmAction, errorInfo, errorText, formatTime, stepInput, usePagedList, uuid } from './useCheck'
const props = defineProps<{ canManage: boolean }>()
const filters = reactive({ keyword: '', archived: '' })
const { rows, total, page, size, loading, error, load } = usePagedList(q => checkApi.templates({ ...q, keyword: filters.keyword || undefined, archived: filters.archived ? filters.archived === 'true' : undefined }))
const createVisible = ref(false), newName = ref(''), newDescription = ref('')
const visible = ref(false), target = ref<CheckTemplate>(), activeTab = ref('versions'), busy = ref(false), formError = ref(''), conflicted = ref(false)
const draft = reactive({ name: '', description: '', steps: [] as Step[] })
const version = ref<TemplateVersion>(), removed = ref<ImageMetadata[]>([]), uploading = reactive(new Set<string>())
const saved = ref('')
const body = () => ({ name: draft.name.trim(), description: draft.description.trim() || null, steps: draft.steps.map(stepInput) })
const dirty = computed(() => JSON.stringify(body()) !== saved.value)
const locked = computed(() => busy.value || uploading.size > 0 || conflicted.value || !!target.value?.archived)
const versions = usePagedList(q => checkApi.versions(target.value!.id, q))
const { rows: versionRows, total: versionTotal, page: versionPage, size: versionSize, loading: versionLoading, error: versionError } = versions
function fill(value: CheckTemplate) {
  target.value = value
  draft.name = value.draft?.name || value.name; draft.description = value.draft?.description || ''
  draft.steps = value.draft ? structuredClone(value.draft.steps) : []
  saved.value = JSON.stringify(body()); conflicted.value = false
}
async function open(row: CheckTemplate) {
  busy.value = true; formError.value = ''; version.value = undefined; removed.value = []
  try { fill(await checkApi.template(row.id)); activeTab.value = props.canManage && !row.archived ? 'draft' : 'versions'; visible.value = true; await versions.load(true) }
  catch (e) { error.value = errorText(e) } finally { busy.value = false }
}
async function create() {
  formError.value = ''
  if (!newName.value.trim()) { formError.value = '模板名称必填'; return }
  busy.value = true
  try { const item = await checkApi.createTemplate({ name: newName.value.trim(), description: newDescription.value.trim() || null }); createVisible.value = false; await load(); await open(item) }
  catch (e) { formError.value = errorText(e) } finally { busy.value = false }
}
function addStep() {
  if (locked.value) return
  draft.steps.push({ step_id: uuid(), step_order: draft.steps.length + 1, name: '', sop: '', acceptance_criteria: '', min_photo_count: 1, standard_image_ids: [], standard_images: [] })
}
function move(index: number, offset: number) {
  if (locked.value) return
  const step = draft.steps.splice(index, 1)[0]!
  draft.steps.splice(index + offset, 0, step)
}
function updateImages(step: Step, images: ImageMetadata[]) {
  for (const image of step.standard_images) if (!images.some(item => item.id === image.id) && !removed.value.some(item => item.id === image.id)) removed.value.push(image)
  step.standard_images = images; step.standard_image_ids = images.map(image => image.id)
}
async function removeStep(index: number) {
  if (locked.value || !await confirmAction('删除此草稿步骤？已发布的历史版本不会改变。')) return
  if (locked.value) return
  const step = draft.steps[index]!
  updateImages(step, []); draft.steps.splice(index, 1)
}
async function save() {
  if (!target.value || locked.value) return
  formError.value = ''
  if (!draft.name.trim()) { formError.value = '模板名称必填'; return }
  busy.value = true
  try { fill(await checkApi.saveDraft(target.value.id, { expected_revision: target.value.revision, ...body() })); ElMessage.success('草稿已保存'); await load() }
  catch (e) { formError.value = errorText(e); if (errorInfo(e).status === 409) conflicted.value = true }
  finally { busy.value = false }
}
async function reload() {
  if (!target.value || !await confirmAction('重新载入服务器草稿将丢弃当前未保存内容。请先保留需要合并的文本，确认继续？')) return
  busy.value = true
  try { fill(await checkApi.template(target.value.id)); formError.value = '' }
  catch (e) { formError.value = errorText(e) } finally { busy.value = false }
}
async function publish() {
  if (!target.value || locked.value || dirty.value) return
  formError.value = ''
  if (!draft.steps.length || draft.steps.some(s => !s.name.trim() || !s.sop.trim() || !s.acceptance_criteria.trim() || !s.standard_image_ids.length)) { formError.value = '发布需至少一个步骤，每步名称、SOP、验收标准和至少一张标准图均必填'; return }
  if (!await confirmAction('发布不可变的新版本？计划不会自动升级到此版本。')) return
  busy.value = true
  try {
    const published = await checkApi.publish(target.value.id, target.value.revision)
    target.value.revision = published.template_revision; target.value.latest_version_id = published.id; target.value.latest_version_number = published.version_number
    version.value = published; activeTab.value = 'versions'; await versions.load(true); await load(); ElMessage.success('版本已发布')
  } catch (e) { formError.value = errorText(e); if (errorInfo(e).status === 409) conflicted.value = true }
  finally { busy.value = false }
}
async function archive(row: CheckTemplate) {
  if (!await confirmAction(row.archived ? '恢复此模板？' : '归档此模板？启用计划引用的模板不能归档，历史版本仍保留。')) return
  try { await checkApi.archiveTemplate(row.id, row.revision, !row.archived); await load() }
  catch (e) { error.value = errorText(e) }
}
async function showVersion(id: string) {
  busy.value = true; formError.value = ''
  try { version.value = await checkApi.version(target.value!.id, id) }
  catch (e) { formError.value = errorText(e) } finally { busy.value = false }
}
async function deleteUnused(image: ImageMetadata) {
  if (!await confirmAction('永久删除此未引用图片？仍被草稿、版本或历史记录引用时，服务端将拒绝删除。')) return
  try { await checkApi.deleteImage(image.id); removed.value = removed.value.filter(item => item.id !== image.id); ElMessage.success('未引用图片已删除') }
  catch (e) { formError.value = errorText(e) }
}
async function beforeClose(done: () => void) { if (!busy.value && !uploading.size && (!dirty.value || await confirmAction('草稿尚未保存，确认放弃本次修改？'))) done() }
onMounted(() => load())
</script>
<template>
  <section>
    <div class="toolbar"><el-input v-model="filters.keyword" class="search-box" placeholder="搜索模板名称" clearable @keyup.enter="load(true)" /><el-select v-if="canManage" v-model="filters.archived" placeholder="归档状态" clearable><el-option label="未归档" value="false" /><el-option label="已归档" value="true" /></el-select><el-button :loading="loading" type="primary" plain @click="load(true)">查询</el-button><PermissionButton type="primary" round :allowed="canManage" module="check" :level="3" @click="newName = ''; newDescription = ''; formError = ''; createVisible = true">创建模板</PermissionButton></div>
    <el-alert v-if="error" :title="error" type="error" :closable="false" show-icon />
    <el-table v-else v-loading="loading || busy" :data="rows" empty-text="暂无可查看的模板" class="check-table"><el-table-column prop="name" label="模板名称" min-width="190" /><el-table-column prop="description" label="说明" min-width="180" show-overflow-tooltip /><el-table-column label="发布版本" width="110"><template #default="{ row }">{{ row.latest_version_number ? `V${row.latest_version_number}` : '未发布' }}</template></el-table-column><el-table-column label="状态" width="100"><template #default="{ row }"><el-tag :type="row.archived ? 'info' : 'primary'">{{ row.archived ? '已归档' : '使用中' }}</el-tag></template></el-table-column><el-table-column label="更新于" min-width="180"><template #default="{ row }">{{ formatTime(row.updated_at) }}</template></el-table-column><el-table-column label="操作" width="170" fixed="right"><template #default="{ row }"><el-button link type="primary" @click="open(row)">{{ canManage ? '查看 / 维护' : '查看版本' }}</el-button><PermissionButton link :type="row.archived ? 'success' : 'warning'" :allowed="canManage" module="check" :level="3" @click="archive(row)">{{ row.archived ? '恢复' : '归档' }}</PermissionButton></template></el-table-column></el-table>
    <div class="foot-show"><el-pagination v-model:current-page="page" v-model:page-size="size" :total="total" :page-sizes="[20,50,100]" layout="total, sizes, prev, pager, next" @current-change="load()" @size-change="load(true)" /></div>
    <el-dialog v-model="createVisible" title="创建点检模板" width="min(560px, 94vw)" :close-on-click-modal="false"><div class="check-dialog"><el-alert v-if="formError" :title="formError" type="error" :closable="false" /><el-form label-position="top" :disabled="busy"><el-form-item label="名称" required><el-input v-model="newName" maxlength="100" /></el-form-item><el-form-item label="说明"><el-input v-model="newDescription" type="textarea" maxlength="2000" :rows="3" /></el-form-item></el-form></div><template #footer><el-button type="primary" :loading="busy" @click="create">创建并编写步骤</el-button></template></el-dialog>
    <el-dialog v-model="visible" :title="target?.name || '模板详情'" width="min(1040px, 96vw)" :close-on-click-modal="false" :before-close="beforeClose" destroy-on-close>
      <div v-if="target" class="check-dialog">
        <p class="muted">修订 {{ target.revision }} · 发布版本内容固定，计划须明确绑定版本。</p>
        <el-alert v-if="formError" :title="formError" type="error" :closable="false" show-icon />
        <el-tabs v-model="activeTab">
          <el-tab-pane v-if="canManage && target.draft" label="维护草稿" name="draft">
            <el-alert v-if="target.archived" title="模板已归档，请从列表恢复后编辑。" type="info" :closable="false" />
            <el-form label-position="top" :disabled="locked"><el-form-item label="模板名称" required><el-input v-model="draft.name" maxlength="100" /></el-form-item><el-form-item label="说明"><el-input v-model="draft.description" type="textarea" maxlength="2000" :rows="2" /></el-form-item>
              <div v-for="(step, index) in draft.steps" :key="step.step_id" class="step-card">
                <div class="section-heading"><h3>步骤 {{ index + 1 }}</h3><div><el-button size="small" :disabled="locked || index === 0" @click="move(index, -1)">上移</el-button><el-button size="small" :disabled="locked || index === draft.steps.length - 1" @click="move(index, 1)">下移</el-button><el-button size="small" type="danger" plain :disabled="locked" @click="removeStep(index)">删除步骤</el-button></div></div>
                <el-form-item label="步骤名称"><el-input v-model="step.name" maxlength="100" /></el-form-item><el-form-item label="SOP 操作说明"><el-input v-model="step.sop" type="textarea" :rows="3" maxlength="8000" show-word-limit /></el-form-item><el-form-item label="验收标准"><el-input v-model="step.acceptance_criteria" type="textarea" :rows="2" maxlength="4000" show-word-limit /></el-form-item><el-form-item label="现场照片最低张数"><el-input-number v-model="step.min_photo_count" :min="0" :max="10" :precision="0" /></el-form-item>
                <h4>标准图片</h4><CheckImages :images="step.standard_images" editable purpose="standard" :scope-id="target.id" :disabled="locked" @update:images="updateImages(step, $event)" @busy="$event ? uploading.add(step.step_id) : uploading.delete(step.step_id)" />
              </div><el-button :disabled="locked || draft.steps.length >= 100" type="primary" plain @click="addStep">添加步骤（{{ draft.steps.length }}/100）</el-button>
            </el-form>
            <div class="dialog-actions"><el-button :disabled="busy || !!uploading.size" @click="reload">重新载入服务器草稿</el-button><el-button type="primary" :disabled="locked" @click="save">保存草稿</el-button><el-button type="success" :disabled="locked || dirty" @click="publish">发布新版本</el-button></div><p class="muted">{{ dirty ? '有未保存修改，请先保存再发布。' : '草稿已保存，可校验并发布。' }} 发布需每步有完整 SOP、验收标准和至少一张标准图。</p>
            <div v-if="removed.length" class="step-card"><h4>本次移除的图片</h4><p class="muted">先保存草稿以解除引用。已发布或其他步骤引用的图片不能删除；也可保留由服务端清理未引用文件。</p><div v-for="image in removed" :key="image.id">{{ image.filename }} <el-button link type="danger" :disabled="locked || dirty" @click="deleteUnused(image)">删除未引用文件</el-button></div></div>
          </el-tab-pane>
          <el-tab-pane label="已发布版本" name="versions">
            <el-alert v-if="versionError" :title="versionError" type="error" :closable="false" /><el-button v-if="versionError" @click="versions.load()">重试</el-button>
            <el-table v-else v-loading="versionLoading" :data="versionRows" empty-text="尚未发布版本"><el-table-column prop="version_number" label="版本" width="80" /><el-table-column prop="name" label="名称" min-width="180" /><el-table-column label="发布时间" min-width="180"><template #default="{ row }">{{ formatTime(row.published_at) }}</template></el-table-column><el-table-column label="操作" width="90"><template #default="{ row }"><el-button link type="primary" :disabled="busy" @click="showVersion(row.id)">查看</el-button></template></el-table-column></el-table>
            <div class="foot-show"><el-pagination v-model:current-page="versionPage" :page-size="versionSize" :total="versionTotal" layout="total, prev, pager, next" @current-change="versions.load()" /></div>
            <div v-if="version"><h3>{{ version.name }} · V{{ version.version_number }}</h3><p class="text-block muted">{{ version.description }}</p><div v-for="step in version.steps" :key="step.step_id" class="step-card"><h3>{{ step.step_order }}. {{ step.name }}</h3><h4>SOP</h4><p class="text-block">{{ step.sop }}</p><h4>验收标准</h4><p class="text-block">{{ step.acceptance_criteria }}</p><p class="muted">现场照片至少 {{ step.min_photo_count }} 张</p><CheckImages :images="step.standard_images" /></div></div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-dialog>
  </section>
</template>
