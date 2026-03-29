<template>
  <div class="page progress-stats">
    <div class="page-header">
      <h1 class="page-title">数据统计</h1>
    </div>
    <div class="stats-list">
      <div v-for="stat in stats" :key="stat.label" class="stat-row card">
        <span class="stat-label">{{ stat.label }}</span>
        <span class="stat-value">{{ stat.value }}{{ stat.unit }}</span>
      </div>
    </div>
    <div class="empty">
      <div class="empty-icon">图表</div>
      <div>详细图表开发中...</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const stats = ref([
  { label: '本周学习', value: '120', unit: ' 分钟' },
  { label: '本月学习', value: '480', unit: ' 分钟' },
  { label: '本年学习', value: '2880', unit: ' 分钟' }
])
</script>