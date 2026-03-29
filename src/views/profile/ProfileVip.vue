<template>
  <div class="page profile-vip">
    <div class="page-header">
      <h1 class="page-title">会员中心</h1>
    </div>
    <div class="vip-card card">
      <div class="vip-title">VIP 会员</div>
      <div class="vip-price">¥99 / 月</div>
      <div class="vip-features">
        <div v-for="feature in features" :key="feature" class="vip-feature">
          {{ feature }}
        </div>
      </div>
      <button class="btn btn-primary btn-block">立即开通</button>
    </div>
  </div>
</template>

<script setup>
const features = [
  '无限AI评测次数',
  '专属课程折扣',
  '优先客服响应',
  '学习数据报告',
  '独家学习资料'
]
</script>