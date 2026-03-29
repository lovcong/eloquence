<template>
  <div class="page progress-calendar">
    <div class="page-header">
      <h1 class="page-title">打卡记录</h1>
    </div>
    <div class="calendar card">
      <div class="calendar-header">2026年3月</div>
      <div class="calendar-grid">
        <div v-for="day in days" :key="day.date" class="calendar-day" :class="{ checked: day.checked }">
          {{ day.date }}
        </div>
      </div>
    </div>
    <div class="legend card">
      <div class="legend-item">
        <span class="legend-dot checked"></span>
        <span>已打卡</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot"></span>
        <span>未打卡</span>
      </div>
    </div>
  </div>
</template>

<script setup>
const days = Array.from({ length: 30 }, (_, i) => ({
  date: i + 1,
  checked: Math.random() > 0.5
}))
</script>