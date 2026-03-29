<template>
  <div class="page assessment-test">
    <div class="page-header">
      <h1 class="page-title">水平定级测试</h1>
    </div>
    <div class="progress-bar">
      <div class="progress-fill" :style="{ width: progress + '%' }"></div>
    </div>
    <div class="progress-text">{{ currentStep + 1 }} / {{ questions.length }}</div>
    <div class="question-card card">
      <div class="question-label">问题 {{ currentStep + 1 }}</div>
      <div class="question-text">{{ currentQuestion.text }}</div>
      <div class="question-tip">点击下方按钮开始录音</div>
    </div>
    <div class="record-control">
      <button class="record-btn" :class="{ recording: isRecording }" @click="isRecording ? stopRecording() : startRecording()">
        {{ isRecording ? '停止' : '开始录音' }}
      </button>
    </div>
    <div class="action-btns">
      <button class="btn btn-primary btn-block" :disabled="!canSubmit" @click="nextQuestion">
        {{ currentStep < questions.length - 1 ? '下一题' : '查看结果' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentStep = ref(0)
const isRecording = ref(false)
const answers = ref([])

const questions = [
  { id: 1, text: '请用英语介绍一下你的家庭', difficulty: 1 },
  { id: 2, text: 'Describe your favorite movie', difficulty: 2 },
  { id: 3, text: 'What do you think is the most important invention in history?', difficulty: 3 },
  { id: 4, text: 'If you could travel anywhere, where would you go and why?', difficulty: 4 },
  { id: 5, text: 'Tell me about a challenging situation you faced and how you handled it', difficulty: 5 }
]

const currentQuestion = computed(() => questions[currentStep.value])
const progress = computed(() => ((currentStep.value + 1) / questions.length) * 100)
const canSubmit = computed(() => answers.value[currentStep.value])

const startRecording = async () => {
  try {
    isRecording.value = true
    setTimeout(() => {
      stopRecording()
    }, 5000)
  } catch (err) {
    console.error('麦克风权限被拒绝:', err)
  }
}

const stopRecording = () => {
  isRecording.value = false
  answers.value[currentStep.value] = `answer_${currentStep.value + 1}`
}

const nextQuestion = () => {
  if (currentStep.value < questions.length - 1) {
    currentStep.value++
  } else {
    router.push('/assessment/result')
  }
}
</script>