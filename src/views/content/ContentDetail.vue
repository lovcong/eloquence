<template>
  <div class="page content-detail">
    <div class="page-header">
      <h1 class="page-title">{{ content.category }}</h1>
    </div>
    <div class="content-card card">
      <div class="content-title">{{ content.title }}</div>
      <div class="content-list">
        <div v-for="(item, i) in content.content" :key="i" class="content-row">
          <div class="text">{{ item.text }}</div>
          <div class="translation">{{ item.translation }}</div>
        </div>
      </div>
    </div>
    <div class="action-row card">
      <button class="collect-btn" :class="{ collected: isCollected }" @click="toggleCollect">
        {{ isCollected ? '已收藏' : '收藏' }}
      </button>
      <button class="record-btn" :class="{ recording: isRecording }" @click="startRecording">
        {{ isRecording ? '录音中...' : '跟读' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isCollected = ref(false)
const isRecording = ref(false)

const content = {
  title: 'How do you do? 的正确用法',
  category: '日常对话',
  content: [
    { text: 'How do you do?', translation: '你好！' },
    { text: "How do you do? I'm pleased to meet you.", translation: '你好，很高兴认识你。' }
  ]
}

const toggleCollect = () => isCollected.value = !isCollected.value

const startRecording = () => {
  isRecording.value = true
  setTimeout(() => isRecording.value = false, 3000)
}
</script>