<template>
  <div class="page profile-settings">
    <div class="page-header">
      <h1 class="page-title">学习设置</h1>
    </div>
    <div class="setting-item card">
      <div class="setting-label">每日学习目标（分钟）</div>
      <div class="goal-options">
        <div v-for="goal in goals" :key="goal" class="goal-option" :class="{ active: dailyGoal === goal }" @click="dailyGoal = goal">
          {{ goal }}
        </div>
      </div>
    </div>
    <div class="setting-item card">
      <div class="setting-label">提醒时间</div>
      <input v-model="reminderTime" type="time" class="input time-input" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const dailyGoal = ref(userStore.userInfo.dailyGoal)
const reminderTime = ref(userStore.userInfo.reminderTime)

const goals = [5, 10, 15, 20, 30]
</script>