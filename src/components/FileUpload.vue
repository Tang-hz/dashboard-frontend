<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{ select: [files: File[]] }>()
const dragging = ref(false)

function onChange(event: Event) {
  const input = event.target as HTMLInputElement
  emit('select', Array.from(input.files ?? []))
  input.value = ''
}

function onDrop(event: DragEvent) {
  dragging.value = false
  emit('select', Array.from(event.dataTransfer?.files ?? []))
}
</script>

<template>
  <label
    class="drop-zone"
    :class="{ dragging }"
    for="monthly-files"
    data-component="file-drop-zone"
    @dragenter.prevent="dragging = true"
    @dragover.prevent="dragging = true"
    @dragleave.prevent="dragging = false"
    @drop.prevent="onDrop"
  >
    <input id="monthly-files" type="file" accept=".xlsx,.xls,.csv" multiple data-action="select-files" @change="onChange">
    <span>
      <span class="upload-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 16V4m0 0L7 9m5-5l5 5M5 15v4h14v-4"/></svg></span>
      <strong>拖入月度 Excel / CSV，或点击选择</strong>
      <p>支持 .xlsx / .xls / .csv · 可一次选择多个月度文件</p>
    </span>
  </label>
</template>
