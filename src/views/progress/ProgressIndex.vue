<template>
  <div class="page progress-index">
    <div class="page-header">
      <h1 class="page-title">学习进度</h1>
    </div>
    <div class="stats-grid card">
      <div v-for="stat in stats" :key="stat.label" class="stat-card">
        <span class="stat-icon">{{ stat.icon }}</span>
        <span class="stat-value">{{ stat.value || 0 }}</span>
        <span class="stat-label">{{ stat.label }}</span>
      </div>
    </div>
    <div class="action-cards">
      <div class="action-card card" @click="router.push('/progress/calendar')">
        <span class="action-icon">日历</span>
        <span class="action-label">打卡记录</span>
        <span class="action-arrow">&gt;</span>
      </div>
      <div class="action-card card" @click="router.push('/progress/stats')">
        <span class="action-icon">图表</span>
        <span class="action-label">数据统计</span>
        <span class="action-arrow">&gt;</span>
      </div>
    </div>
    <div class="today-card card" @click="userStore.checkIn()">
      <span class="today-icon">打卡</span>
      <span class="today-label">今日打卡</span>
      <span class="today-status">{{ isCheckedIn ? '已打卡' : '点击打卡' }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const stats = [
  { label: '连续学习', value: userStore.progress.currentStreak, unit: '天', icon: '连续' },
  { label: '总学习时长', value: userStore.progress.totalMinutes, unit: '分钟', icon: '时间' },
  { label: '测评次数', value: userStore.progress.levelTests, unit: '次', icon: '测评' },
  { label: '平均分', value: userStore.progress.avgScore, unit: '分', icon: '分数' }
]

const isCheckedIn = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return userStore.progress.lastStudyDate === today
})
</script>