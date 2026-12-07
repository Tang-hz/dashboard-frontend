<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { dashboardState } from '../stores/dashboard'

const route = useRoute()
const title = computed(() => String(route.meta.title ?? '月度看板'))
const description = computed(() => String(route.meta.description ?? ''))
const isDataPage = computed(() => route.name === 'data')
const dataStatus = computed(() => {
  if (dashboardState.stage === 'ready') return `已生成 ${dashboardState.files.length} 个文件的分析结果`
  if (dashboardState.files.length > 0) return `已选择 ${dashboardState.files.length} 个文件`
  return '尚未导入数据'
})
</script>

<template>
  <header class="topbar">
    <div class="page-heading">
      <h1>{{ title }}</h1>
      <p>{{ description }} · {{ dataStatus }}</p>
    </div>
    <div class="topbar-actions">
      <span class="local-status" aria-live="polite">
        <span class="status-dot" :class="{ pending: dashboardState.stage !== 'ready' }"></span>
        {{ dashboardState.stage === 'ready' ? '本地分析结果已就绪' : '本地数据模式' }}
      </span>
      <RouterLink v-if="isDataPage" class="button button-primary" to="/overview" aria-label="查看看板">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9m6 10V5m6 14v-7m4 7H2"/></svg>
        <span>查看看板</span>
      </RouterLink>
      <RouterLink v-else class="button button-primary" to="/data" aria-label="导入月度数据" data-action="open-import">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m0 0L7 9m5-5l5 5M5 15v4h14v-4"/></svg>
        <span>导入月度数据</span>
      </RouterLink>
    </div>
  </header>
</template>
