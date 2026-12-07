<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'
import FilterBar from '../components/FilterBar.vue'
import { FEATURE_TABS } from '../config/dashboard'
import {
  dashboardState,
  hasDataset,
  selectFeature,
} from '../stores/dashboard'
import {
  applyDashboardFilters,
  requestExport,
} from '../stores/dashboardGateway'
import type { HeatmapCell, HeatmapRow } from '../types/dashboard'

const router = useRouter()
const heatmapIntents = computed(() => Array.from(new Set(
  dashboardState.heatmapRows.flatMap((row) => row.cells.map((cell) => cell.intent)),
)))
const rankedRows = computed(() => dashboardState.associationRows
  .filter((row) => row.featureKey === dashboardState.selectedFeature)
  .sort((a, b) => b.concentration - a.concentration)
  .slice(0, 5))
const visibleRows = computed(() => dashboardState.associationRows
  .filter((row) => row.featureKey === dashboardState.selectedFeature))

function findCell(row: HeatmapRow, intent: string) {
  return row.cells.find((cell) => cell.intent === intent)
}

function heatClass(cell?: HeatmapCell) {
  if (!cell) return 'heat-0'
  if (cell.concentration < 0.75) return 'heat-0'
  if (cell.concentration < 0.95) return 'heat-1'
  if (cell.concentration < 1.1) return 'heat-2'
  if (cell.concentration < 1.3) return 'heat-3'
  if (cell.concentration < 1.5) return 'heat-4'
  return 'heat-5'
}

function openDetails(row: HeatmapRow, intent: string) {
  dashboardState.filters.intent = intent
  dashboardState.filters[dashboardState.selectedFeature] = row.featureValue
  void router.push('/details')
}

const formatRate = (value: number) => `${(value * 100).toFixed(1)}%`
</script>

<template>
  <div class="stack">
    <FilterBar id-prefix="association" @apply="applyDashboardFilters" />

    <div class="association-layout">
      <section class="panel" aria-labelledby="heatmap-title">
        <div class="panel-header">
          <div><h2 class="panel-title" id="heatmap-title">特征—投诉意图热力图</h2><p class="panel-subtitle">格子数值大于 1，表示该意图在此特征取值中相对集中</p></div>
          <button class="button" type="button" :disabled="!hasDataset" data-action="export-association" @click="requestExport('association')">导出分析结果</button>
        </div>
        <div class="panel-body feature-tabs-body">
          <div class="segmented" id="feature-tabs" data-component="feature-tabs" aria-label="特征类别">
            <button v-for="tab in FEATURE_TABS" :key="tab.key" type="button" :class="{ active: dashboardState.selectedFeature === tab.key }" :data-feature="tab.key" @click="selectFeature(tab.key)">{{ tab.label }}</button>
          </div>
        </div>
        <div v-if="dashboardState.heatmapRows.length" class="heatmap-wrap">
          <table class="heatmap" id="feature-intent-heatmap" data-chart="feature-intent-heatmap" aria-label="特征与投诉意图集中度热力图">
            <thead><tr><th>特征取值</th><th v-for="intent in heatmapIntents" :key="intent">{{ intent }}</th></tr></thead>
            <tbody>
              <tr v-for="row in dashboardState.heatmapRows" :key="row.featureValue">
                <th class="row-label">{{ row.featureValue }}</th>
                <td v-for="intent in heatmapIntents" :key="intent" :class="heatClass(findCell(row, intent))">
                  <button v-if="findCell(row, intent)" type="button" :title="`样本量 ${findCell(row, intent)?.sampleCount} 条`" @click="openDetails(row, intent)">{{ findCell(row, intent)?.concentration.toFixed(2) }}</button>
                  <span v-else>—</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <EmptyState v-else title="尚未生成热力图" description="导入数据并由数据逻辑模块写入 heatmapRows 后展示，不使用模拟色块。" />
        <div class="heatmap-legend">
          <span>低于整体水平</span>
          <span class="legend-scale" aria-label="集中度颜色图例"><span>0</span><span class="legend-swatch heat-0"></span><span class="legend-swatch heat-1"></span><span class="legend-swatch heat-2"></span><span class="legend-swatch heat-3"></span><span class="legend-swatch heat-4"></span><span class="legend-swatch heat-5"></span><span>≥ 1.5</span></span>
          <span>相对集中</span>
        </div>
        <p class="definition-note"><strong>指标口径：</strong>集中度 = 某特征取值下该意图的记录覆盖率 ÷ 全体样本中该意图的记录覆盖率。最小样本量、缺失值和分母为 0 的处理由数据逻辑模块统一执行。</p>
      </section>

      <section class="panel" aria-labelledby="ranking-title">
        <div class="panel-header"><div><h2 class="panel-title" id="ranking-title">高关联组合 TOP 5</h2><p class="panel-subtitle">当前特征类别 · 按集中度降序</p></div></div>
        <div v-if="rankedRows.length" class="ranking-list" id="association-ranking" data-component="association-ranking">
          <div v-for="row in rankedRows" :key="`${row.featureValue}-${row.intent}`" class="ranking-item">
            <div class="ranking-topline"><div class="ranking-name">{{ row.featureValue }} × {{ row.intent }}<span>{{ FEATURE_TABS.find((tab) => tab.key === row.featureKey)?.label }}</span></div><span class="concentration">{{ row.concentration.toFixed(2) }}</span></div>
            <div class="ranking-meta"><span>样本 {{ row.recordCount }} 条</span><span>特征内占比 {{ formatRate(row.featureRate) }}</span></div>
          </div>
        </div>
        <EmptyState v-else title="暂无高关联组合" description="当前没有可排序的真实关联结果。" action-text="" />
        <div class="panel-footer"><RouterLink class="text-link" to="/details">查看关联记录明细<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5l5 5-5 5"/></svg></RouterLink></div>
      </section>
    </div>

    <section class="panel" aria-labelledby="cross-table-title">
      <div class="panel-header"><div><h2 class="panel-title" id="cross-table-title">特征组合统计明细</h2><p class="panel-subtitle">用于核对热力图数值与导出月度分析底表</p></div><span class="badge">{{ visibleRows.length }} 个组合</span></div>
      <div v-if="visibleRows.length" class="table-wrap">
        <table class="data-table" id="association-detail-table" data-table="association-detail">
          <thead><tr><th>特征取值</th><th>投诉意图</th><th class="number-cell">意图记录数</th><th class="number-cell">特征内记录占比</th><th class="number-cell">整体记录占比</th><th class="number-cell">集中度</th><th>样本提示</th></tr></thead>
          <tbody>
            <tr v-for="row in visibleRows" :key="`${row.featureValue}-${row.intent}`"><td class="primary-cell">{{ row.featureValue }}</td><td class="primary-cell">{{ row.intent }}</td><td class="number-cell">{{ row.recordCount }}</td><td class="number-cell">{{ formatRate(row.featureRate) }}</td><td class="number-cell">{{ formatRate(row.overallRate) }}</td><td class="number-cell">{{ row.concentration.toFixed(2) }}</td><td><span class="badge" :class="row.sampleWarning ? 'badge-warning' : 'badge-success'">{{ row.sampleWarning ? '关注样本量' : '样本达标' }}</span></td></tr>
          </tbody>
        </table>
      </div>
      <div v-else class="table-empty">暂无特征组合统计结果。</div>
    </section>
  </div>
</template>

<style scoped>
.feature-tabs-body { padding-bottom: 12px; }
</style>
