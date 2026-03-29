<template>
  <div class="page course-learn">
    <div class="learn-player">
      <div class="player-screen">视频</div>
      <div class="player-controls">
        <button @click="handlePrev">上一个</button>
        <button class="play-btn" @click="togglePlay">{{ isPlaying ? '暂停' : '播放' }}</button>
        <button @click="handleNext">下一个</button>
      </div>
    </div>
    <div class="lesson-info card">
      <div class="lesson-title">{{ current.title }}</div>
      <div class="lesson-duration">{{ current.duration }}</div>
    </div>
    <div class="lesson-list card">
      <div v-for="lesson in lessons" :key="lesson.id" class="lesson-item" :class="{ active: currentLesson === lesson.id }">
        <span>{{ lesson.id }}. {{ lesson.title }}</span>
        <span>{{ lesson.duration }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const currentLesson = ref(1)
const isPlaying = ref(false)

const lessons = [
  { id: 1, title: '如何用英语做自我介绍', duration: '5:30' },
  { id: 2, title: '介绍你的工作', duration: '4:20' },
  { id: 3, title: '谈论你的公司', duration: '6:10' }
]

const current = ref(lessons[0])

const togglePlay = () => isPlaying.value = !isPlaying.value
const handlePrev = () => {}
const handleNext = () => {}
</script>