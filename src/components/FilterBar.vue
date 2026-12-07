<script setup lang="ts">
import { INTENT_OPTIONS, PRICE_BAND_OPTIONS } from '../config/dashboard'
import { dashboardState, resetFilters } from '../stores/dashboard'

const props = defineProps<{ idPrefix: string }>()
const emit = defineEmits<{ apply: []; reset: [] }>()
const fieldId = (name: string) => `${props.idPrefix}-${name}`

function onReset() {
  resetFilters()
  emit('reset')
}
</script>

<template>
  <section class="filter-panel panel" :aria-labelledby="`${idPrefix}-title`">
    <div class="filter-heading">
      <h2 :id="`${idPrefix}-title`">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6 7v5l-4 2v-7L4 5z"/></svg>
        分析条件
      </h2>
      <span>筛选条件用于联动当前页面的全部结果</span>
    </div>
    <form class="filter-grid" :data-form="idPrefix" @submit.prevent="emit('apply')">
      <div class="field">
        <label :for="fieldId('month')">统计月份</label>
        <select :id="fieldId('month')" v-model="dashboardState.filters.month" data-field="month">
          <option value="">全部月份</option>
          <option v-for="month in dashboardState.availableMonths" :key="month" :value="month">{{ month }}</option>
        </select>
      </div>
      <div class="field">
        <label :for="fieldId('intent')">投诉意图</label>
        <select :id="fieldId('intent')" v-model="dashboardState.filters.intent" data-field="intent">
          <option value="">全部投诉意图</option>
          <option v-for="intent in INTENT_OPTIONS" :key="intent" :value="intent">{{ intent }}</option>
        </select>
      </div>
      <div class="field">
        <label :for="fieldId('price')">主套价格区间</label>
        <select :id="fieldId('price')" v-model="dashboardState.filters.priceBand" data-field="priceBand">
          <option value="">全部价格区间</option>
          <option v-for="band in PRICE_BAND_OPTIONS" :key="band" :value="band">{{ band }}</option>
        </select>
      </div>
      <div class="field">
        <label :for="fieldId('payment')">付费方式</label>
        <select :id="fieldId('payment')" v-model="dashboardState.filters.paymentType" data-field="paymentType">
          <option value="">全部付费方式</option>
          <option v-for="option in dashboardState.paymentOptions" :key="option" :value="option">{{ option }}</option>
        </select>
      </div>
      <div class="field">
        <label :for="fieldId('tenure')">在网时长</label>
        <select :id="fieldId('tenure')" v-model="dashboardState.filters.tenure" data-field="tenure">
          <option value="">全部在网时长</option>
          <option v-for="option in dashboardState.tenureOptions" :key="option" :value="option">{{ option }}</option>
        </select>
      </div>
      <div class="field">
        <label :for="fieldId('brand')">客户品牌</label>
        <select :id="fieldId('brand')" v-model="dashboardState.filters.brand" data-field="brand">
          <option value="">全部客户品牌</option>
          <option v-for="option in dashboardState.brandOptions" :key="option" :value="option">{{ option }}</option>
        </select>
      </div>
      <div class="filter-actions">
        <button class="button button-primary" type="submit" data-action="apply-filters">查询</button>
        <button class="button button-quiet" type="button" data-action="reset-filters" @click="onReset">重置</button>
      </div>
    </form>
  </section>
</template>
