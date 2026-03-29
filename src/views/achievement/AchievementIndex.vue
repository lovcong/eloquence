<template>
  <div class="page achievement-index">
    <div class="page-header">
      <h1 class="page-title">成就系统</h1>
    </div>
    <div class="achievement-grid">
      <div v-for="item in achievements" :key="item.id" class="achievement-card card" :class="{ unlocked: item.unlocked }" @click="handleDetail(item.id)">
        <span class="achievement-icon">{{ item.icon }}</span>
        <div class="achievement-title">{{ item.title }}</div>
        <div class="achievement-desc">{{ item.desc }}</div>
        <div v-if="!item.unlocked" class="achievement-progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: item.progress + '%' }"></div>
          </div>
          <div class="progress-text">{{ item.progress }}%</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const achievements = [
  { id: 1, title: '首次测评', icon: '测评', desc: '完成水平测评', unlocked: true, progress: 100 },
  { id: 2, title: '7 天连续学习', icon: '连续', desc: '连续学习 7 天', unlocked: true, progress: 100 },
  { id: 3, title: '30 天连续学习', icon: '坚持', desc: '连续学习 30 天', unlocked: false, progress: 23 },
  { id: 4, title: '口语达人', icon: '达人', desc: '获得 100 次评测', unlocked: false, progress: 45 },
  { id: 5, title: '社区之星', icon: '星星', desc: '发布 10 篇帖子', unlocked: false, progress: 30 }
]

const handleDetail = (id) => {
  router.push({ path: '/achievement/detail', query: { id } })
}
</script>