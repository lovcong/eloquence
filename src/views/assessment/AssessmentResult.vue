<template>
  <div class="page assessment-result">
    <div class="result-card card">
      <div class="result-badge">{{ result.level }} 级</div>
      <div class="result-score">{{ result.score }} 分</div>
      <div class="result-desc">{{ result.description }}</div>
    </div>
    <div class="suggestions card">
      <div class="suggestions-title">学习建议</div>
      <div class="suggestion-list">
        <div v-for="(item, index) in result.suggestions" :key="index" class="suggestion-item">
          {{ index + 1 }}. {{ item }}
        </div>
      </div>
    </div>
    <div class="action-btns">
      <button class="btn btn-outline btn-block" @click="handleRetest">重新测试</button>
      <button class="btn btn-primary btn-block" @click="handleStartPractice">开始练习</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const result = ref({
  level: 5,
  score: 82,
  description: '你的口语水平已达到 B2 中级，能够清晰表达复杂想法',
  suggestions: [
    '建议继续练习口语连读和语调',
    '可以尝试参与社区话题讨论',
    '推荐学习商务英语课程'
  ]
})

const handleRetest = () => {
  router.push('/assessment/test')
}

const handleStartPractice = () => {
  userStore.setUserInfo({ level: result.value.level })
  router.push('/practice')
}
</script>