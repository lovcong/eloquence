<template>
  <div class="page practice-scene">
    <div class="page-header">
      <h1 class="page-title">场景练习</h1>
    </div>
    <div class="practice-content card">
      <div class="practice-progress">{{ currentIndex + 1 }} / {{ questions.length }}</div>
      <div class="practice-text">{{ current.text }}</div>
      <div class="practice-translation">{{ current.translation }}</div>
      <div class="record-wrapper">
        <button class="record-btn" :class="{ recording: isRecording }" @click="startRecording">
          {{ isRecording ? '录音中...' : '按住说话' }}
        </button>
      </div>
    </div>
    <div class="action-btns">
      <button class="btn btn-primary btn-block" @click="handleNext">
        {{ isLast ? '查看结果' : '下一题' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const sceneId = computed(() => route.query.id)

const currentIndex = ref(0)
const isRecording = ref(false)

const questions = [
  { id: 1, text: 'Hello, how are you today?', translation: '你好，今天怎么样？' },
  { id: 2, text: 'I would like a cup of coffee, please.', translation: '请给我一杯咖啡。' },
  { id: 3, text: 'Could you tell me the way to the station?', translation: '你能告诉我去车站怎么走吗？' }
]

const current = computed(() => questions[currentIndex.value])
const isLast = computed(() => currentIndex.value === questions.length - 1)

const startRecording = () => {
  isRecording.value = true
  setTimeout(() => {
    isRecording.value = false
  }, 3000)
}

const handleNext = () => {
  if (!isLast.value) {
    currentIndex.value++
  } else {
    router.push('/practice/result')
  }
}
</script>