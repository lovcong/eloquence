<template>
  <div id="app">
    <router-view />
    <TabBar v-if="showTabBar" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TabBar from '@/components/TabBar.vue'

const route = useRoute()
const showTabBar = computed(() => {
  return ['home', 'practice', 'progress', 'profile'].includes(route.name)
})
</script>

<style>
#app {
  padding-bottom: 60px;
}
</style>