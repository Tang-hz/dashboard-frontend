<script setup lang="ts">
import EmptyState from './EmptyState.vue'

withDefaults(defineProps<{
  ready: boolean
  loading?: boolean
  error?: string
  emptyTitle: string
  emptyDescription: string
  compact?: boolean
}>(), {
  loading: false,
  error: '',
  compact: false,
})
</script>

<template>
  <div class="chart-frame" :class="{ compact }">
    <div v-if="error" class="alert alert-error" role="alert">{{ error }}</div>
    <div v-else-if="loading" class="loading-state" aria-label="图表加载中" aria-live="polite">
      <span class="skeleton"></span><span class="skeleton"></span><span class="skeleton"></span>
    </div>
    <slot v-else-if="ready" />
    <EmptyState v-else :title="emptyTitle" :description="emptyDescription" />
  </div>
</template>
