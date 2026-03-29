<template>
  <div class="page practice-result">
    <div class="result-card card">
      <div class="score-circle">
        <div class="score-value">{{ result.score }}</div>
        <div class="score-label">综合得分</div>
      </div>
      <div class="score-details">
        <div class="score-item">
          <span>发音</span>
          <span class="score-num">{{ result.pronunciation }}</span>
        </div>
        <div class="score-item">
          <span>流利度</span>
          <span class="score-num">{{ result.fluency }}</span>
        </div>
        <div class="score-item">
          <span>准确度</span>
          <span class="score-num">{{ result.accuracy }}</span>
        </div>
      </div>
    </div>
    <div class="feedback card">
      <div class="feedback-title">改进建议</div>
      <div v-for="(item, i) in result.feedback" :key="i" class="feedback-item">
        {{ item }}
      </div>
    </div>
    <div class="action-btns">
      <button class="btn btn-outline btn-block" @click="handleRetry">再练一次</button>
      <button class="btn btn-primary btn-block">下一课程</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const result = {
  score: 85,
  pronunciation: 88,
  fluency: 82,
  accuracy: 85,
  feedback: [
    '发音整体清晰，语调自然',
    '建议加强 th 音的发音练习',
    '注意连读的自然度'
  ]
}

const handleRetry = () => router.push('/practice')
</script>