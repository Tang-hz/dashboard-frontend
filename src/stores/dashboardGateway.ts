import type { DashboardFilters, ExportKind } from '../types/dashboard'
import {
  dashboardState,
  patchDashboardState,
} from '../stores/dashboard'

export interface DashboardHandlers {
  importFiles?: (files: File[]) => Promise<void>
  applyFilters?: (filters: DashboardFilters) => void | Promise<void>
  exportData?: (kind: ExportKind) => void | Promise<void>
}

const handlers: DashboardHandlers = {}

/** 由数据逻辑同事在应用入口注册真实处理器。 */
export function registerDashboardHandlers(next: DashboardHandlers) {
  Object.assign(handlers, next)
}

export async function requestImport() {
  if (dashboardState.files.length === 0 || dashboardState.processing) return
  if (!handlers.importFiles) {
    patchDashboardState({ error: '数据解析模块尚未接入。当前仅保存本次选择的文件，尚未读取文件内容。' })
    return
  }

  patchDashboardState({ processing: true, stage: 'validating', error: '' })
  try {
    await handlers.importFiles(dashboardState.files.map((item) => item.source))
    patchDashboardState({ stage: 'ready' })
  } catch (error) {
    patchDashboardState({
      stage: 'error',
      error: error instanceof Error ? error.message : '数据导入失败，请检查文件后重试。',
    })
  } finally {
    patchDashboardState({ processing: false })
  }
}

export async function applyDashboardFilters() {
  if (!handlers.applyFilters) return
  await handlers.applyFilters({ ...dashboardState.filters })
}

export async function requestExport(kind: ExportKind) {
  if (!handlers.exportData) {
    patchDashboardState({ error: '导出模块尚未接入，当前未生成任何文件。' })
    return
  }
  await handlers.exportData(kind)
}
