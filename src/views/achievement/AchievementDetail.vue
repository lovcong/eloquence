<template>
  <div class="page achievement-detail">
    <div class="page-header">
      <h1 class="page-title">成就详情</h1>
    </div>
    <div class="achievement-card card">
      <span class="achievement-icon-large">{{ achievement.icon }}</span>
      <div class="achievement-title">{{ achievement.title }}</div>
      <div class="achievement-desc">{{ achievement.desc }}</div>
      <div v-if="achievement.unlocked" class="unlock-date">
        解锁时间：{{ achievement.date }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.query.id

const achievement = {
  title: '7 天连续学习',
  icon: '连续',
  desc: '坚持连续学习 7 天',
  unlocked: true,
  date: '2026-03-15'
}
</script>