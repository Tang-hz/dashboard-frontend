<script setup lang="ts">
import ChartFrame from '../components/ChartFrame.vue'
import FilterBar from '../components/FilterBar.vue'
import MetricStrip from '../components/MetricStrip.vue'
import WorkflowSteps from '../components/WorkflowSteps.vue'
import {
  dashboardState,
  hasDataset,
} from '../stores/dashboard'
import {
  applyDashboardFilters,
  requestExport,
} from '../stores/dashboardGateway'

const formatRate = (value: number) => `${(value * 100).toFixed(1)}%`
</script>

<template>
  <div class="stack">
    <WorkflowSteps :stage="dashboardState.stage" />
    <FilterBar id-prefix="overview" @apply="applyDashboardFilters" />
    <MetricStrip :metrics="dashboardState.metrics" />

    <div class="overview-grid">
      <section class="panel" aria-labelledby="trend-title">
        <div class="panel-header">
          <div>
            <h2 class="panel-title" id="trend-title">多月投诉趋势</h2>
            <p class="panel-subtitle">投诉记录数与意图命中次数分别统计</p>
          </div>
          <button class="button" type="button" :disabled="!hasDataset" data-action="export-overview" @click="requestExport('overview')">导出</button>
        </div>
        <ChartFrame
          :ready="hasDataset"
          :loading="dashboardState.processing"
          empty-title="尚未生成月度趋势"
          empty-description="导入一个或多个月度文件后，由数据逻辑模块在此渲染趋势图。"
        >
          <div id="monthly-trend-chart" class="chart-mount" data-chart="monthly-trend" role="img" aria-label="多月投诉趋势图"></div>
        </ChartFrame>
      </section>

      <section class="panel" aria-labelledby="distribution-title">
        <div class="panel-header">
          <div>
            <h2 class="panel-title" id="distribution-title">投诉意图分布</h2>
            <p class="panel-subtitle">展示当前筛选范围内的意图记录数与占比</p>
          </div>
        </div>
        <ChartFrame
          :ready="hasDataset"
          :loading="dashboardState.processing"
          empty-title="尚未生成意图分布"
          empty-description="当前没有可展示的统计结果，导入数据后生成。"
          compact
        >
          <div id="intent-distribution-chart" class="chart-mount" data-chart="intent-distribution" role="img" aria-label="投诉意图分布图"></div>
        </ChartFrame>
        <div class="panel-footer">
          <span class="chart-note">一条投诉可命中多个意图，记录占比合计可能超过 100%。</span>
        </div>
      </section>
    </div>

    <section class="panel" aria-labelledby="top-combination-title">
      <div class="panel-header">
        <div>
          <h2 class="panel-title" id="top-combination-title">高关联特征组合</h2>
          <p class="panel-subtitle">按数据模块计算的集中度排序，小样本标记沿用同一结果</p>
        </div>
        <RouterLink class="text-link" to="/association">进入特征关联分析
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5l5 5-5 5"/></svg>
        </RouterLink>
      </div>
      <div v-if="dashboardState.associationRows.length" class="table-wrap">
        <table class="data-table" id="top-association-table" data-table="top-association">
          <thead><tr><th>特征取值</th><th>投诉意图</th><th class="number-cell">投诉记录数</th><th class="number-cell">特征内占比</th><th class="number-cell">整体占比</th><th class="number-cell">集中度</th></tr></thead>
          <tbody>
            <tr v-for="row in dashboardState.associationRows.slice(0, 5)" :key="`${row.featureKey}-${row.featureValue}-${row.intent}`">
              <td class="primary-cell">{{ row.featureValue }}</td><td class="primary-cell">{{ row.intent }}</td><td class="number-cell">{{ row.recordCount }}</td><td class="number-cell">{{ formatRate(row.featureRate) }}</td><td class="number-cell">{{ formatRate(row.overallRate) }}</td><td class="number-cell">{{ row.concentration.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="table-empty">暂无关联分析结果。导入数据并完成指标计算后展示。</div>
    </section>
  </div>
</template>
