<template>
  <div class="page content-favorites">
    <div class="page-header">
      <h1 class="page-title">我的收藏</h1>
    </div>
    <div class="favorites-list">
      <div v-for="item in favorites" :key="item.id" class="favorite-item card">
        <div class="title">{{ item.title }}</div>
        <div class="category">{{ item.category }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
const favorites = [
  { id: 1, title: '商务邮件开场白大全', category: '商务职场' },
  { id: 2, title: '感谢信模板集锦', category: '情感表达' }
]
</script>