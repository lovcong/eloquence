<template>
  <div class="page profile-about">
    <div class="page-header">
      <h1 class="page-title">关于我们</h1>
    </div>
    <div class="app-info card">
      <div class="app-logo">App</div>
      <div class="app-name">言成</div>
      <div class="app-version">{{ version }}</div>
    </div>
    <div class="links-list">
      <div class="link-item card">用户协议</div>
      <div class="link-item card">隐私政策</div>
      <div class="link-item card">联系客服</div>
    </div>
  </div>
</template>

<script setup>
const version = 'v1.0.0'
</script>