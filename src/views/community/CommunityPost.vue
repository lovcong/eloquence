<template>
  <div class="page community-post">
    <div class="page-header">
      <h1 class="page-title">发布作品</h1>
    </div>
    <textarea v-model="content" class="input post-input" placeholder="分享你的学习心得..." rows="6"></textarea>
    <button class="btn btn-primary btn-block" :disabled="!content || isPosting" @click="handlePost">
      {{ isPosting ? '发布中...' : '发布' }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const content = ref('')
const isPosting = ref(false)

const handlePost = () => {
  if (!content.value) return
  isPosting.value = true
  setTimeout(() => {
    router.back()
  }, 1000)
}
</script>