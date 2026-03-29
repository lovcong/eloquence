<template>
  <div class="page course-mine">
    <div class="page-header">
      <h1 class="page-title">我的课程</h1>
    </div>
    <div class="my-course-list">
      <div v-for="course in courses" :key="course.id" class="course-card card" @click="handleContinue(course.id)">
        <span class="course-icon">{{ course.image }}</span>
        <div class="course-info">
          <div class="course-title">{{ course.title }}</div>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: course.progress + '%' }"></div>
          </div>
          <div class="progress-text">已学习 {{ course.progress }}%</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const courses = [
  { id: 1, title: '日常口语速成', progress: 60, image: '日常' },
  { id: 2, title: '发音纠正特训', progress: 30, image: '发音' }
]

const handleContinue = (id) => router.push('/course/learn')
</script>