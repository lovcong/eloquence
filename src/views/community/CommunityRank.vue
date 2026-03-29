<template>
  <div class="page community-rank">
    <div class="page-header">
      <h1 class="page-title">排行榜</h1>
    </div>
    <div class="rank-tabs">
      <div class="rank-tab" :class="{ active: activeTab === 'day' }" @click="activeTab = 'day'">日榜</div>
      <div class="rank-tab" :class="{ active: activeTab === 'week' }" @click="activeTab = 'week'">周榜</div>
      <div class="rank-tab" :class="{ active: activeTab === 'month' }" @click="activeTab = 'month'">月榜</div>
    </div>
    <div class="rank-list">
      <div v-for="item in ranks" :key="item.rank" class="rank-item card">
        <span class="rank-num">{{ item.rank }}</span>
        <span class="rank-avatar">{{ item.avatar }}</span>
        <span class="rank-user">{{ item.user }}</span>
        <span class="rank-streak">{{ item.streak }} 天</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('day')

const ranks = ref([
  { rank: 1, user: '学习达人', avatar: '奖牌', streak: 30 },
  { rank: 2, user: '口语王者', avatar: '奖牌', streak: 28 },
  { rank: 3, user: '进步之星', avatar: '奖牌', streak: 25 },
  { rank: 4, user: 'Emma', avatar: '头像', streak: 20 },
  { rank: 5, user: 'Johnson', avatar: '头像', streak: 18 }
])
</script>