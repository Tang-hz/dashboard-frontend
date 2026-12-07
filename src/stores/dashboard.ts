import { computed, reactive } from 'vue'
import type {
  DashboardFilters,
  DashboardState,
  FeatureKey,
} from '../types/dashboard'

export function createEmptyFilters(): DashboardFilters {
  return {
    month: '',
    intent: '',
    priceBand: '',
    paymentType: '',
    tenure: '',
    brand: '',
    keyword: '',
  }
}

function createInitialState(): DashboardState {
  return {
    stage: 'empty',
    processing: false,
    error: '',
    files: [],
    records: [],
    visibleRecords: [],
    metrics: {
      recordCount: null,
      intentHits: null,
      averageIntents: null,
      featureCompleteness: null,
    },
    availableMonths: [],
    paymentOptions: [],
    tenureOptions: [],
    brandOptions: [],
    heatmapRows: [],
    associationRows: [],
    selectedFeature: 'priceBand',
    filters: createEmptyFilters(),
  }
}

export const dashboardState = reactive<DashboardState>(createInitialState())
export const hasDataset = computed(() => dashboardState.records.length > 0)

export function registerFiles(files: File[]) {
  if (files.length === 0) return

  const items = files.map((source) => ({
    id: crypto.randomUUID(),
    source,
    name: source.name,
    size: source.size,
    lastModified: source.lastModified,
    month: null,
    recordCount: null,
    status: 'pending' as const,
    message: null,
  }))

  dashboardState.files.push(...items)
  dashboardState.stage = 'selected'
  dashboardState.error = ''
}

export function removeFile(id: string) {
  const index = dashboardState.files.findIndex((item) => item.id === id)
  if (index >= 0) dashboardState.files.splice(index, 1)
  if (dashboardState.files.length === 0 && dashboardState.records.length === 0) {
    dashboardState.stage = 'empty'
  }
}

export function resetFilters() {
  dashboardState.filters = createEmptyFilters()
}

export function selectFeature(feature: FeatureKey) {
  dashboardState.selectedFeature = feature
}

/**
 * 数据逻辑模块通过该入口写入解析、统计或查询结果。
 * 页面只消费状态，不自行计算业务指标。
 */
export function patchDashboardState(patch: Partial<DashboardState>) {
  Object.assign(dashboardState, patch)
}

export function clearDashboard() {
  Object.assign(dashboardState, createInitialState())
}
