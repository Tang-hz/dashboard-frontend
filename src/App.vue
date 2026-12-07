<script setup lang="ts">
import AppSidebar from './components/AppSidebar.vue'
import AppHeader from './components/AppHeader.vue'
import { dashboardState, patchDashboardState } from './stores/dashboard'
</script>

<template>
  <a class="skip-link" href="#main-content">跳到主内容</a>
  <div class="app-shell">
    <AppSidebar />
    <div class="main-shell">
      <AppHeader />
      <main class="content" id="main-content" tabindex="-1">
        <div v-if="dashboardState.error" class="alert alert-error global-alert" role="alert">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/></svg>
          <span class="alert-content">{{ dashboardState.error }}</span>
          <button class="alert-close" type="button" aria-label="关闭错误提示" @click="patchDashboardState({ error: '' })">×</button>
        </div>
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.global-alert { margin-bottom: 16px; }
</style>
