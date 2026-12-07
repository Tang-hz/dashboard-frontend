<script setup lang="ts">
import { computed } from 'vue'
import FileUpload from '../components/FileUpload.vue'
import {
  clearDashboard,
  dashboardState,
  registerFiles,
  removeFile,
} from '../stores/dashboard'
import { requestImport } from '../stores/dashboardGateway'
import type { FileStatus } from '../types/dashboard'

const monthRange = computed(() => {
  if (dashboardState.availableMonths.length === 0) return '—'
  return dashboardState.availableMonths.join('、')
})
const statusText: Record<FileStatus, string> = {
  pending: '待校验',
  validating: '校验中',
  ready: '可使用',
  warning: '有警告',
  error: '校验失败',
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

function clearAll() {
  if (dashboardState.files.length === 0 && dashboardState.records.length === 0) return
  if (window.confirm('确定清除当前浏览器中已选择的文件和分析状态吗？')) clearDashboard()
}
</script>

<template>
  <div class="stack">
    <section class="data-summary panel" aria-label="本地数据概况">
      <span>当前文件 <strong>{{ dashboardState.files.length }}</strong> 个</span>
      <span>已加载投诉记录 <strong>{{ dashboardState.records.length }}</strong> 条</span>
      <span>可用月份 <strong>{{ monthRange }}</strong></span>
      <span class="badge" :class="dashboardState.stage === 'ready' ? 'badge-success' : ''">{{ dashboardState.stage === 'ready' ? '数据可用于分析' : '等待有效数据' }}</span>
    </section>

    <div class="upload-layout">
      <section class="panel" aria-labelledby="upload-title">
        <div class="panel-header"><div><h2 class="panel-title" id="upload-title">导入月度文件</h2><p class="panel-subtitle">选择文件后先进入待校验列表，解析逻辑由独立数据模块完成</p></div><span class="badge">多文件</span></div>
        <div class="panel-body">
          <FileUpload @select="registerFiles" />
          <div class="alert upload-alert">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>
            <span>当前骨架不读取文件内容，也不向服务器上传。点击“校验并导入”时，将调用数据逻辑同事注册的 `importFiles` 处理器。</span>
          </div>
          <button class="button button-primary import-button" type="button" :disabled="dashboardState.files.length === 0 || dashboardState.processing" data-action="import-files" @click="requestImport">
            {{ dashboardState.processing ? '正在处理' : '校验并导入' }}
          </button>
        </div>
      </section>

      <section class="panel" aria-labelledby="format-title">
        <div class="panel-header"><div><h2 class="panel-title" id="format-title">当前数据规范</h2><p class="panel-subtitle">与现阶段上游月度文件字段保持一致</p></div></div>
        <div class="panel-body">
          <ul class="format-list">
            <li>必需字段：<code>投诉意图</code>、<code>主套价格区间</code>、<code>付费方式</code>、<code>在网时长</code>、<code>客户品牌</code></li>
            <li>统计月份优先读取数据列；没有该列时，由解析模块从规范文件名提取</li>
            <li>一条投诉多意图时，建议一行一个“投诉—意图”；一行多值需统一分隔符</li>
            <li>价格区间统一为 <code>[0,29)</code>、<code>[29,59)</code>、<code>[59,89)</code>、<code>[89,119)</code>、<code>[119,∞)</code></li>
            <li>文件扩展名仅用于前端选择提示，真实格式和内容由解析模块校验</li>
          </ul>
        </div>
      </section>
    </div>

    <section class="panel" aria-labelledby="files-title">
      <div class="panel-header"><div><h2 class="panel-title" id="files-title">月度文件列表</h2><p class="panel-subtitle">以下仅展示本次实际选择的文件，不含预置或模拟文件</p></div><span class="badge">{{ dashboardState.files.length }} 个文件</span></div>
      <div v-if="dashboardState.files.length" class="table-wrap">
        <table class="data-table" id="imported-files-table" data-table="imported-files">
          <thead><tr><th>统计月份</th><th>文件名</th><th class="number-cell">有效记录数</th><th>文件大小</th><th>文件修改时间</th><th>处理状态</th><th>操作</th></tr></thead>
          <tbody>
            <tr v-for="item in dashboardState.files" :key="item.id">
              <td class="primary-cell">{{ item.month ?? '待解析' }}</td><td>{{ item.name }}</td><td class="number-cell">{{ item.recordCount ?? '—' }}</td><td>{{ formatFileSize(item.size) }}</td><td>{{ new Date(item.lastModified).toLocaleString('zh-CN') }}</td><td><span class="badge" :class="{ 'badge-success': item.status === 'ready', 'badge-warning': item.status === 'warning', 'badge-danger': item.status === 'error' }">{{ statusText[item.status] }}</span></td><td><button class="button button-quiet" type="button" :aria-label="`移除 ${item.name}`" @click="removeFile(item.id)">移除</button></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="table-empty" id="file-empty-state">尚未选择月度文件。</div>
      <div class="table-toolbar"><p>文件内容持久化与按月分片存储由数据模块接入</p><button class="button button-quiet" type="button" :disabled="dashboardState.files.length === 0 && dashboardState.records.length === 0" data-action="clear-local-data" @click="clearAll">清除本地数据</button></div>
    </section>

    <section class="reserved-note panel" aria-labelledby="reserved-title">
      <div><h2 id="reserved-title">后续扩展字段预留</h2><p>补充投诉发生日期后开放日下钻与异常热点；补充脱敏客户标识、行为类型、行为发生日期后开放行为转化。现有路由和页面结构无需改变。</p></div>
      <span class="badge">不影响当前版本</span>
    </section>
  </div>
</template>

<style scoped>
.upload-alert { margin-top: 12px; }
.import-button { width: 100%; margin-top: 12px; }
</style>
