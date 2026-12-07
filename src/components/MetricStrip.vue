<script setup lang="ts">
import type { DashboardMetrics } from '../types/dashboard'

const props = defineProps<{ metrics: DashboardMetrics }>()
const integer = new Intl.NumberFormat('zh-CN')
const formatInteger = (value: number | null) => value === null ? '—' : integer.format(value)
const formatAverage = (value: number | null) => value === null ? '—' : value.toFixed(2)
const formatPercent = (value: number | null) => value === null ? '—' : value.toFixed(1)
</script>

<template>
  <section class="stats-strip panel" aria-label="月度核心指标">
    <div class="stat-item">
      <div class="stat-label">投诉记录数</div>
      <div class="stat-value" :class="{ 'is-empty': props.metrics.recordCount === null }" id="kpi-record-count">
        {{ formatInteger(props.metrics.recordCount) }}<small v-if="props.metrics.recordCount !== null">条</small>
      </div>
      <div class="stat-meta">按投诉记录去重</div>
    </div>
    <div class="stat-item">
      <div class="stat-label">意图命中次数</div>
      <div class="stat-value" :class="{ 'is-empty': props.metrics.intentHits === null }" id="kpi-intent-hits">
        {{ formatInteger(props.metrics.intentHits) }}<small v-if="props.metrics.intentHits !== null">次</small>
      </div>
      <div class="stat-meta">多标签结果分别计数</div>
    </div>
    <div class="stat-item">
      <div class="stat-label">单条投诉平均意图数</div>
      <div class="stat-value" :class="{ 'is-empty': props.metrics.averageIntents === null }" id="kpi-average-intent">
        {{ formatAverage(props.metrics.averageIntents) }}<small v-if="props.metrics.averageIntents !== null">个</small>
      </div>
      <div class="stat-meta">由数据逻辑模块计算</div>
    </div>
    <div class="stat-item">
      <div class="stat-label">特征字段完整率</div>
      <div class="stat-value" :class="{ 'is-empty': props.metrics.featureCompleteness === null }" id="kpi-completeness">
        {{ formatPercent(props.metrics.featureCompleteness) }}<small v-if="props.metrics.featureCompleteness !== null">%</small>
      </div>
      <div class="stat-meta">缺失值处理口径由数据模块决定</div>
    </div>
  </section>
</template>
