<template>
  <div class="page community-index">
    <div class="page-header">
      <h1 class="page-title">社区</h1>
      <div class="header-actions">
        <span @click="handleRank">排行</span>
        <span @click="handlePost">发布</span>
      </div>
    </div>
    <div class="tabs">
      <div v-for="tab in tabs" :key="tab" class="tab-item" :class="{ active: activeTab === tab }" @click="activeTab = tab">
        {{ tab }}
      </div>
    </div>
    <div class="post-list">
      <div v-for="post in posts" :key="post.id" class="post-card card">
        <div class="post-header">
          <span class="post-avatar">{{ post.avatar }}</span>
          <span class="post-user">{{ post.user }}</span>
        </div>
        <div class="post-content">{{ post.content }}</div>
        <div class="post-actions">
          <span class="like-btn" :class="{ liked: post.liked }" @click="toggleLike(post)">
            {{ post.liked ? '已赞' : '点赞' }} {{ post.likes }}
          </span>
          <span>评论 {{ post.comments }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeTab = ref('hot')

const tabs = ['热门', '最新', '关注']

const posts = ref([
  {
    id: 1,
    user: 'Johnson',
    avatar: '用户',
    content: '坚持口语打卡 30 天，我的发音终于有进步了！',
    likes: 128,
    comments: 32,
    liked: false
  },
  {
    id: 2,
    user: 'Emma',
    avatar: '用户',
    content: '有没有一起练习商务英语的伙伴？组个队！',
    likes: 89,
    comments: 45,
    liked: true
  }
])

const toggleLike = (post) => {
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
}

const handlePost = () => router.push('/community/post')
const handleRank = () => router.push('/community/rank')
</script>