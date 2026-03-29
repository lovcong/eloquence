<template>
  <div class="page practice-index">
    <div class="page-header">
      <h1 class="page-title">口语练习</h1>
    </div>
    <div class="scene-list">
      <div v-for="scene in scenes" :key="scene.id" class="scene-card card" @click="handleSelectScene(scene.id)">
        <span class="scene-icon">{{ scene.icon }}</span>
        <div class="scene-info">
          <div class="scene-label">{{ scene.label }}</div>
          <div class="scene-desc">{{ scene.desc }}</div>
        </div>
        <div class="scene-progress">{{ scene.progress }}/5</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const scenes = [
  { id: 'daily', label: '日常对话', icon: '日常', desc: '打招呼、购物、点餐', progress: 3 },
  { id: 'business', label: '商务职场', icon: '商务', desc: '会议、演讲、邮件', progress: 0 },
  { id: 'travel', label: '旅行出游', icon: '旅行', desc: '问路、住宿、景点', progress: 0 },
  { id: 'emotion', label: '情感表达', icon: '情感', desc: '感谢、道歉、祝福', progress: 0 }
]

const handleSelectScene = (id) => {
  router.push({ path: '/practice/scene', query: { id } })
}
</script>