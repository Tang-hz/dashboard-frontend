export type FeatureKey = 'priceBand' | 'paymentType' | 'tenure' | 'brand'
export type ProcessingStage = 'empty' | 'selected' | 'validating' | 'ready' | 'error'
export type FileStatus = 'pending' | 'validating' | 'ready' | 'warning' | 'error'
export type ExportKind = 'association' | 'details' | 'overview'

export interface DashboardFilters {
  month: string
  intent: string
  priceBand: string
  paymentType: string
  tenure: string
  brand: string
  keyword: string
}

export interface ComplaintRecord {
  recordId?: string
  month: string
  intents: string[]
  priceBand: string
  paymentType: string
  tenure: string
  brand: string
}

export interface DashboardMetrics {
  recordCount: number | null
  intentHits: number | null
  averageIntents: number | null
  featureCompleteness: number | null
}

export interface DataFileItem {
  id: string
  source: File
  name: string
  size: number
  lastModified: number
  month: string | null
  recordCount: number | null
  status: FileStatus
  message: string | null
}

export interface HeatmapCell {
  intent: string
  concentration: number
  sampleCount: number
}

export interface HeatmapRow {
  featureValue: string
  cells: HeatmapCell[]
}

export interface AssociationStatRow {
  featureKey: FeatureKey
  featureValue: string
  intent: string
  recordCount: number
  featureRate: number
  overallRate: number
  concentration: number
  sampleWarning: boolean
}

export interface DashboardState {
  stage: ProcessingStage
  processing: boolean
  error: string
  files: DataFileItem[]
  records: ComplaintRecord[]
  visibleRecords: ComplaintRecord[]
  metrics: DashboardMetrics
  availableMonths: string[]
  paymentOptions: string[]
  tenureOptions: string[]
  brandOptions: string[]
  heatmapRows: HeatmapRow[]
  associationRows: AssociationStatRow[]
  selectedFeature: FeatureKey
  filters: DashboardFilters
}
