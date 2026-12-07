<script setup lang="ts">
import { computed } from 'vue'
import type { ProcessingStage } from '../types/dashboard'

const props = defineProps<{ stage: ProcessingStage }>()
const steps = computed(() => {
  const ready = props.stage === 'ready'
  const empty = props.stage === 'empty'
  return [
    { label: '导入文件', note: '选择多月文件', status: empty ? 'current' : 'done' },
    { label: '校验数据', note: '检查字段与记录', status: empty ? 'pending' : ready ? 'done' : 'current' },
    { label: '生成分析', note: '计算看板指标', status: ready ? 'done' : 'pending' },
    { label: '查看结果', note: '图表与明细', status: ready ? 'current' : 'pending' },
  ]
})
</script>

<template>
  <section class="workflow panel" aria-label="分析流程">
    <div v-for="(step, index) in steps" :key="step.label" class="workflow-step" :class="step.status">
      <span class="step-indicator" aria-hidden="true">{{ step.status === 'done' ? '✓' : index + 1 }}</span>
      <span><strong>{{ step.label }}</strong><small>{{ step.note }}</small></span>
    </div>
  </section>
</template>
