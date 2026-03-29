<template>
  <div class="page content-index">
    <div class="page-header">
      <h1 class="page-title">内容库</h1>
      <span class="favorites-btn" @click="handleFavorites">收藏</span>
    </div>
    <div class="search-box">
      <input v-model="searchQuery" class="input" placeholder="搜索内容..." @keyup.enter="handleSearch" />
    </div>
    <div class="categories">
      <div v-for="cat in categories" :key="cat.id" class="category-item" @click="handleCategory(cat.id)">
        <span class="cat-icon">{{ cat.icon }}</span>
        <span class="cat-label">{{ cat.label }}</span>
        <span class="cat-count">{{ cat.count }}</span>
      </div>
    </div>
    <div class="content-list">
      <div class="list-title">推荐内容</div>
      <div v-for="item in contents" :key="item.id" class="content-item card" @click="handleDetail(item.id)">
        <div class="content-title">{{ item.title }}</div>
        <div class="content-meta">
          <span>{{ item.category }}</span>
          <span>{{ item.collected ? '已收藏' : '未收藏' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref('')

const categories = ref([
  { id: 1, label: '日常对话', icon: '日常', count: 56 },
  { id: 2, label: '商务职场', icon: '商务', count: 42 },
  { id: 3, label: '旅行出游', icon: '旅行', count: 38 },
  { id: 4, label: '情感表达', icon: '情感', count: 24 },
  { id: 5, label: '常用短语', icon: '短语', count: 100 },
  { id: 6, label: '发音技巧', icon: '发音', count: 30 }
])

const contents = ref([
  { id: 1, title: 'How do you do? 的正确用法', category: '日常对话', collected: false },
  { id: 2, title: '商务邮件开场白大全', category: '商务职场', collected: true },
  { id: 3, title: '机场必备英语表达', category: '旅行出游', collected: false }
])

const handleSearch = () => {
  if (searchQuery.value) {
    router.push({ path: '/content/search', query: { q: searchQuery.value } })
  }
}

const handleCategory = (id) => {
  router.push({ path: '/content/list', query: { category: id } })
}

const handleDetail = (id) => {
  router.push({ path: '/content/detail', query: { id } })
}

const handleFavorites = () => router.push('/content/favorites')
</script>