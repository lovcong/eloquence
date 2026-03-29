<template>
  <div class="page community-topic">
    <div class="topic-header card">
      <div class="topic-title">{{ topic.title }}</div>
      <div class="topic-desc">{{ topic.desc }}</div>
      <div class="topic-stats">
        <span>{{ topic.posts }} 帖子</span> - <span>{{ topic.participants }} 人参与</span>
      </div>
    </div>
  </div>
</template>

<script setup>
const topic = {
  title: '30 天口语打卡挑战',
  desc: '一起坚持每天练习口语',
  posts: 156,
  participants: 89
}
</script>