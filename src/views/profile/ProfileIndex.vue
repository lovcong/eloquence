<template>
  <div class="page profile-index">
    <div class="user-card card">
      <div class="user-avatar">用户</div>
      <div class="user-name">{{ userStore.userInfo.name || '未登录' }}</div>
      <div class="user-level">等级 {{ userStore.userInfo.level || '-' }}</div>
    </div>
    <div class="menu-list">
      <div v-for="item in menuItems" :key="item.path" class="menu-item" @click="router.push(item.path)">
        <span class="menu-icon">{{ item.icon }}</span>
        <span class="menu-label">{{ item.label }}</span>
        <span class="menu-arrow">&gt;</span>
      </div>
    </div>
    <div class="logout-btn">
      <button class="btn btn-outline btn-block">退出登录</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const menuItems = [
  { path: '/profile/settings', label: '学习设置', icon: '设置' },
  { path: '/profile/security', label: '账户安全', icon: '安全' },
  { path: '/profile/vip', label: '会员中心', icon: 'VIP' },
  { path: '/profile/about', label: '关于我们', icon: '关于' }
]
</script>