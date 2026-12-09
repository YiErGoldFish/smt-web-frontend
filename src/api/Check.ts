import { get, post, put, patch, del, request, getBlob } from './request'

export type ID = string
export type Result = 'pass' | 'fail' | 'undetermined'
export type DeviceStatus = 'active' | 'inactive'
export type TaskStatus = 'pending' | 'completed' | 'cancelled'
export interface PageQuery { page_number?: number; page_size?: number }
export interface Page<T> { total: number; items: T[] }
export interface Access { can_view: boolean; can_execute: boolean; can_manage: boolean }
export interface Audit { id: ID; revision: number; created_by: ID; created_at: string; updated_at: string }
export interface DeviceInput { code: string; name: string; section?: string | null; line?: string | null; location?: string | null; status?: DeviceStatus }
export interface Device extends Audit { code: string; name: string; section: string | null; line: string | null; location: string | null; status: DeviceStatus }
export interface DeviceQuery extends PageQuery { keyword?: string; section?: string; line?: string; status?: DeviceStatus }
export type DevicePatch = Partial<Omit<DeviceInput, 'code'>> & { expected_revision: number }
export interface ImageMetadata {
  id: ID; purpose: 'standard' | 'evidence'; template_id: ID | null; task_id: ID | null
  filename: string; content_type: string; size_bytes: number; width: number; height: number
  content_path: string; uploaded_by: ID; uploaded_at: string; expires_at: string | null
}
export interface StepInput { step_id: ID; name: string; sop: string; acceptance_criteria: string; standard_image_ids: ID[]; min_photo_count: number }
export interface Step extends StepInput { step_order: number; standard_images: ImageMetadata[] }
export interface DraftInput { name: string; description: string | null; steps: StepInput[] }
export interface Draft extends Omit<DraftInput, 'steps'> { steps: Step[] }
export interface CheckTemplate extends Audit {
  archived: boolean; latest_version_id: ID | null; latest_version_number: number | null
  name: string; description: string | null; draft?: Draft
}
export interface TemplateQuery extends PageQuery { keyword?: string; archived?: boolean }
export interface VersionSummary { id: ID; template_id: ID; version_number: number; name: string; description: string | null; published_by: ID; published_at: string }
export interface TemplateVersion extends VersionSummary { steps: Step[] }
export interface Slot { slot_id: ID; name: string; start_time: string; due_time: string; due_day_offset: 0 | 1 }
export interface Schedule { mode: 'shift' | 'day_interval'; timezone: 'Asia/Shanghai'; start_date: string; end_date: string | null; interval_days: number; excluded_dates: string[]; slots: Slot[] }
export interface PlanInput { name: string; template_id: ID; template_version_id: ID; device_ids: ID[]; schedule: Schedule; status: 'active' | 'paused' }
// Older stored schedule JSON may omit excluded_dates; normalize it when filling the editor.
export interface PlanSummary extends Audit, Omit<PlanInput, 'device_ids' | 'schedule'> { schedule: Omit<Schedule, 'excluded_dates'> & { excluded_dates?: string[] }; effective_at: string; device_count: number; active_device_count: number }
export interface Plan extends PlanSummary { device_ids: ID[] }
export interface PlanQuery extends PageQuery { keyword?: string; status?: 'active' | 'paused'; template_id?: ID; device_id?: ID }
export interface PreviewInput { schedule: Schedule; device_ids: ID[]; from_date: string; to_date: string }
export interface Preview { timezone: string; active_device_count: number; expected_task_count: number; items: { business_date: string; slot_id: ID; slot_name: string; opens_at: string; due_at: string; device_count: number }[] }
export interface ResourceQuery { date_from?: string; date_to?: string; plan_id?: ID; device_id?: ID; template_id?: ID; section?: string; line?: string }
export interface TaskQuery extends ResourceQuery, PageQuery { status?: TaskStatus; overdue_only?: boolean }
export interface Generation { generation_checked_through: string | null; generation_delayed: boolean }
export interface TaskSnapshot {
  task_id: ID; plan_id: ID; plan_revision: number; plan_name: string; device_id: ID; device_code: string
  device_name: string; device_location: string | null; section: string | null; line: string | null
  template_id: ID; template_version_id: ID; template_name: string; business_date: string
  slot_id: ID; slot_name: string; opens_at: string; due_at: string; steps: Step[]
}
export interface TaskSummary extends Omit<TaskSnapshot, 'task_id' | 'device_location' | 'steps'> {
  id: ID; revision: number; status: TaskStatus; is_overdue: boolean; completed_at: string | null
  is_late: boolean | null; record_id: ID | null; cancelled_by: ID | null; cancelled_at: string | null; cancel_reason: string | null
}
export interface TaskDetail extends TaskSummary { device_location: string | null; steps: Step[]; generation_checked_through: string | null; generation_delayed?: boolean }
export interface Statistics extends Generation {
  expected_count: number; pending_count: number; overdue_count: number; completed_count: number
  late_count: number; pass_count: number; fail_count: number; undetermined_count: number
  cancelled_count: number; completion_rate: number | null
}
export interface StepResultInput { step_id: ID; result: Result; note: string | null; image_ids: ID[]; captured_at: string | null }
export interface SubmissionInput { client_request_id: ID; source: 'web'; results: StepResultInput[] }
export interface Submission { task_id: ID; record_id: ID; task_status: 'completed'; submitted_at: string; is_late: boolean; overall_result: Result }
export interface RecordQuery extends ResourceQuery, PageQuery { submitted_by?: ID; overall_result?: Result; is_late?: boolean }
export interface RecordSummary extends Omit<TaskSnapshot, 'plan_revision' | 'device_location' | 'opens_at' | 'steps'> {
  id: ID; submitted_by: ID; submitted_by_name: string; submitted_at: string; source: 'web' | 'android'; is_late: boolean; overall_result: Result
}
export interface CheckRecord extends RecordSummary { client_request_id: ID; task_snapshot: TaskSnapshot; results: (StepResultInput & { images: ImageMetadata[] })[] }
export interface CheckErrorData { error_key?: string; field_errors?: { field: string; message: string }[]; current_revision?: number; existing_record_id?: ID }

const root = '/check'
const idPath = (resource: string, id: ID) => `${root}/${resource}/${encodeURIComponent(id)}`
export const checkApi = {
  access: () => get<Access>(`${root}/access`),
  devices: (params: DeviceQuery) => get<Page<Device>>(`${root}/devices`, params),
  createDevices: (items: DeviceInput[]) => post<{ created_count: number; items: Device[] }>(`${root}/devices`, { items }),
  device: (id: ID) => get<Device>(idPath('devices', id)),
  updateDevice: (id: ID, data: DevicePatch) => patch<Device>(idPath('devices', id), data),
  templates: (params: TemplateQuery) => get<Page<CheckTemplate>>(`${root}/templates`, params),
  createTemplate: (data: { name: string; description?: string | null }) => post<CheckTemplate>(`${root}/templates`, data),
  template: (id: ID) => get<CheckTemplate>(idPath('templates', id)),
  saveDraft: (id: ID, data: DraftInput & { expected_revision: number }) => put<CheckTemplate>(`${idPath('templates', id)}/draft`, data),
  archiveTemplate: (id: ID, expected_revision: number, archived: boolean) => patch<CheckTemplate>(idPath('templates', id), { expected_revision, archived }),
  versions: (id: ID, params: PageQuery) => get<Page<VersionSummary>>(`${idPath('templates', id)}/versions`, params),
  publish: (id: ID, expected_revision: number) => post<TemplateVersion & { template_revision: number }>(`${idPath('templates', id)}/versions`, { expected_revision }),
  version: (id: ID, versionId: ID) => get<TemplateVersion>(`${idPath('templates', id)}/versions/${encodeURIComponent(versionId)}`),
  plans: (params: PlanQuery) => get<Page<PlanSummary>>(`${root}/plans`, params),
  createPlan: (data: Omit<PlanInput, 'status'> & { status: 'paused' }) => post<Plan>(`${root}/plans`, data),
  plan: (id: ID) => get<Plan>(idPath('plans', id)),
  updatePlan: (id: ID, data: Partial<PlanInput> & { expected_revision: number }) => patch<Plan>(idPath('plans', id), data),
  preview: (data: PreviewInput) => post<Preview>(`${root}/schedule-previews`, data),
  tasks: (params: TaskQuery) => get<Page<TaskSummary> & Generation>(`${root}/tasks`, params),
  task: (id: ID) => get<TaskDetail>(idPath('tasks', id)),
  cancelTask: (id: ID, expected_revision: number, reason: string) => patch<TaskDetail>(idPath('tasks', id), { expected_revision, status: 'cancelled', reason }),
  statistics: (params: ResourceQuery) => get<Statistics>(`${root}/statistics`, params),
  uploadImage: (file: File, scope: { purpose: 'standard'; template_id: ID } | { purpose: 'evidence'; task_id: ID }) => {
    const data = new FormData()
    data.append('file', file)
    data.append('purpose', scope.purpose)
    if (scope.purpose === 'standard') data.append('template_id', scope.template_id)
    else data.append('task_id', scope.task_id)
    return request<ImageMetadata>({ url: `${root}/images`, method: 'POST', data, timeout: 120000 })
  },
  imageContent: async (id: ID) => (await getBlob(`${idPath('images', id)}/content`, undefined, { timeout: 60000 })).data as Blob,
  deleteImage: (id: ID) => del<null>(idPath('images', id)),
  submit: (id: ID, data: SubmissionInput) => post<Submission>(`${idPath('tasks', id)}/submissions`, data),
  records: (params: RecordQuery) => get<Page<RecordSummary>>(`${root}/records`, params),
  record: (id: ID) => get<CheckRecord>(idPath('records', id)),
}
