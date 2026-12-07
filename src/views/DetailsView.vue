<script setup lang="ts">
import FilterBar from '../components/FilterBar.vue'
import { dashboardState, hasDataset } from '../stores/dashboard'
import { applyDashboardFilters, requestExport } from '../stores/dashboardGateway'
</script>

<template>
  <div class="stack">
    <FilterBar id-prefix="details" @apply="applyDashboardFilters" />

    <section class="panel" aria-labelledby="detail-table-title">
      <div class="panel-header">
        <div><h2 class="panel-title" id="detail-table-title">投诉记录明细</h2><p class="panel-subtitle">仅展示上游文件所含字段，多意图以标签形式展示</p></div>
        <div class="field search-field"><label for="detail-keyword">字段内搜索</label><input id="detail-keyword" v-model="dashboardState.filters.keyword" type="search" placeholder="输入意图、品牌或付费方式" data-field="keyword"></div>
      </div>
      <div class="active-filters detail-filter-summary">
        <span>当前加载结果：</span><span class="filter-chip">{{ dashboardState.visibleRecords.length }} 条记录</span><span>筛选条件由数据逻辑模块执行</span>
      </div>
      <div v-if="dashboardState.visibleRecords.length" class="table-wrap">
        <table class="data-table" id="complaint-detail-table" data-table="complaint-detail">
          <thead><tr><th>记录标识</th><th>统计月份</th><th>投诉意图</th><th>主套价格区间</th><th>付费方式</th><th>在网时长</th><th>客户品牌</th></tr></thead>
          <tbody>
            <tr v-for="(record, index) in dashboardState.visibleRecords" :key="record.recordId ?? index">
              <td>{{ record.recordId ?? '—' }}</td><td>{{ record.month }}</td><td><span v-for="intent in record.intents" :key="intent" class="badge intent-badge">{{ intent }}</span></td><td class="primary-cell">{{ record.priceBand }}</td><td>{{ record.paymentType }}</td><td>{{ record.tenure }}</td><td>{{ record.brand }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="table-empty" id="detail-empty-state">暂无明细记录。导入数据或调整筛选条件后，由数据逻辑模块更新此处。</div>
      <div class="table-toolbar">
        <p>当前展示 {{ dashboardState.visibleRecords.length }} 条 · 大数据量采用分页或虚拟滚动</p>
        <button class="button button-primary" type="button" :disabled="!hasDataset" data-action="export-details" @click="requestExport('details')">导出筛选结果</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.detail-filter-summary { margin: 0 18px 14px; padding-top: 0; border-top: 0; }
.intent-badge { margin: 2px 4px 2px 0; }
</style>
