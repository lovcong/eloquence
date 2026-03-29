<template>
  <div class="page game-index">
    <div class="page-header">
      <h1 class="page-title">游戏中心</h1>
    </div>

    <div class="game-list">
      <div class="game-card card" @click="router.push('/game/idiom')">
        <div class="game-icon">成语</div>
        <div class="game-info">
          <div class="game-title">成语消消乐</div>
          <div class="game-desc">从16个汉字中找出4个成语</div>
        </div>
        <div class="game-arrow">开始</div>
      </div>
    </div>

    <div class="coming-soon card">
      <div class="coming-title">更多游戏开发中...</div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>