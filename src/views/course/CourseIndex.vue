<template>
  <div class="page course-index">
    <div class="page-header">
      <h1 class="page-title">课程中心</h1>
      <span class="mine-btn" @click="handleMine">我的课程</span>
    </div>
    <div class="tabs">
      <div v-for="tab in tabs" :key="tab" class="tab-item" :class="{ active: activeTab === tab }" @click="activeTab = tab">
        {{ tab }}
      </div>
    </div>
    <div class="course-list">
      <div v-for="course in courses" :key="course.id" class="course-card card" @click="handleCourseClick(course.id)">
        <span class="course-icon">{{ course.image }}</span>
        <div class="course-info">
          <div class="course-title">{{ course.title }}</div>
          <div class="course-meta">{{ course.teacher }} - {{ course.lessons }} 节课</div>
        </div>
        <div class="course-price">{{ course.price === 0 ? '免费' : '¥' + course.price }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const tabs = ['推荐', '免费', '付费']
const activeTab = ref('推荐')

const courses = ref([
  { id: 1, title: '商务英语精讲', teacher: 'Johnson', lessons: 20, price: 99, image: '商务' },
  { id: 2, title: '日常口语速成', teacher: 'Emma', lessons: 15, price: 0, image: '日常' },
  { id: 3, title: '旅游英语必备', teacher: 'Mike', lessons: 18, price: 49, image: '旅行' },
  { id: 4, title: '发音纠正特训', teacher: 'Lisa', lessons: 10, price: 0, image: '发音' }
])

const handleCourseClick = (id) => {
  router.push({ path: '/course/detail', query: { id } })
}

const handleMine = () => router.push('/course/mine')
</script>