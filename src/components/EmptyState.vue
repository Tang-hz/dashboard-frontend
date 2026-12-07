<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  description: string
  actionText?: string
  actionRoute?: string
}>(), {
  actionText: '导入月度数据',
  actionRoute: '/data',
})
</script>

<template>
  <div class="empty-state">
    <span class="empty-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M4 19V9m6 10V5m6 14v-7m4 7H2"/></svg>
    </span>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
    <RouterLink v-if="actionText" class="button" :to="actionRoute">{{ actionText }}</RouterLink>
  </div>
</template>
