<template>
  <div class="page course-detail">
    <div class="course-header card">
      <span class="course-icon-large">{{ course.image }}</span>
      <div class="course-title">{{ course.title }}</div>
      <div class="course-meta">{{ course.teacher }} - {{ course.lessons }} 节课 - {{ course.students }} 人学习</div>
    </div>
    <div class="course-desc card">
      <div class="desc-title">课程介绍</div>
      <div class="desc-text">{{ course.description }}</div>
    </div>
    <div class="course-chapters card">
      <div class="chapters-title">课程目录</div>
      <div v-for="(chapter, i) in course.chapters" :key="i" class="chapter-item">
        <span>{{ chapter.title }}</span>
        <span class="chapter-lessons">{{ chapter.lessons }} 节</span>
      </div>
    </div>
    <div class="course-action">
      <button class="btn btn-primary btn-block" @click="handleLearn">开始学习</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const courseId = route.query.id

const course = {
  title: '商务英语精讲',
  teacher: 'Johnson',
  lessons: 20,
  students: 1234,
  price: 99,
  image: '商务',
  description: '系统学习商务场景口语，提升职场竞争力',
  chapters: [
    { title: '第一章：自我介绍', lessons: 5, completed: 0 },
    { title: '第二章：会议讨论', lessons: 5, completed: 0 },
    { title: '第三章：商务谈判', lessons: 5, completed: 0 },
    { title: '第四章：邮件沟通', lessons: 5, completed: 0 }
  ]
}

const handleLearn = () => router.push('/course/learn')
</script>