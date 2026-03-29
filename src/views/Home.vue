<template>
  <div class="page home">
    <div class="home-header">
      <div class="user-info">
        <div class="avatar-placeholder">用</div>
        <div class="greeting">
          <div class="greeting-text">欢迎来到言成</div>
          <div class="greeting-sub">提升你的口语水平</div>
        </div>
      </div>
    </div>
    <div class="quick-entry card">
      <div class="quick-title">快捷入口</div>
      <div class="quick-grid">
        <div v-for="item in shortcuts" :key="item.path" class="quick-item" @click="handleQuickAction(item.path)">
          <span class="quick-icon">{{ item.icon }}</span>
          <div class="quick-label">{{ item.label }}</div>
          <div class="quick-desc">{{ item.desc }}</div>
        </div>
      </div>
    </div>
    <div class="stats-overview card">
      <div class="stats-title">学习概览</div>
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-value">{{ userStore.progress.currentStreak }}</div>
          <div class="stat-label">连续学习天数</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">{{ userStore.progress.totalMinutes }}</div>
          <div class="stat-label">总学习分钟</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">{{ userStore.userInfo.level || '-' }}</div>
          <div class="stat-label">当前等级</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">{{ userStore.progress.avgScore || '-' }}</div>
          <div class="stat-label">平均分</div>
        </div>
      </div>
    </div>
    <div class="func-list">
      <div class="func-item" @click="router.push('/community')">
        <span class="func-icon">社区</span>
        <span class="func-label">社区互动</span>
        <span class="func-arrow">&gt;</span>
      </div>
      <div class="func-item" @click="router.push('/achievement')">
        <span class="func-icon">成就</span>
        <span class="func-label">成就系统</span>
        <span class="func-arrow">&gt;</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const shortcuts = [
  { path: '/assessment', label: '水平测评', icon: '测评', desc: '测试你的口语水平' },
  { path: '/practice', label: '口语练习', icon: '练习', desc: 'AI 智能评测' },
  { path: '/course', label: '课程中心', icon: '课程', desc: '精品课程' },
  { path: '/content', label: '内容库', icon: '内容', desc: '口语素材' },
  { path: '/game', label: '游戏中心', icon: '游戏', desc: '趣味学习' }
]

const handleQuickAction = (path) => {
  router.push(path)
}
</script>