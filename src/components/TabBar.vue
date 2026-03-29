<template>
  <div class="tab-bar">
    <div
      v-for="tab in tabs"
      :key="tab.name"
      class="tab-item"
      :class="{ active: isActive(tab.name) }"
      @click="navigate(tab.path)"
    >
      <span class="tab-icon">{{ tab.icon }}</span>
      <span>{{ tab.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const tabs = [
  { name: 'home', label: '首页', path: '/' },
  { name: 'practice', label: '练习', path: '/practice' },
  { name: 'progress', label: '进度', path: '/progress' },
  { name: 'profile', label: '我的', path: '/profile' }
]

const navigate = (path) => {
  router.push(path)
}

const isActive = (name) => route.name === name
</script>