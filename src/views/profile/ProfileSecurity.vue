<template>
  <div class="page profile-security">
    <div class="page-header">
      <h1 class="page-title">账户安全</h1>
    </div>
    <div class="setting-item card">
      <div class="setting-label">绑定手机号</div>
      <input v-model="phone" class="input" placeholder="请输入手机号" />
    </div>
    <div class="setting-item card">
      <div class="setting-label">绑定邮箱</div>
      <input v-model="email" class="input" placeholder="请输入邮箱" />
    </div>
    <div class="setting-item card">
      <div class="setting-label">修改密码</div>
      <button class="btn btn-outline btn-block">修改密码</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const phone = ref('')
const email = ref('')
</script>