<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
import AuthLayout from '@/components/layout/AuthLayout.vue'

const route = useRoute()

// const layoutComponent = computed(() => {
//   return route.meta.layout === 'main' ? MainLayout : AuthLayout
// })

const layoutComponent = computed(() => {
  switch (route.meta.layout) {
    case 'main':
      return MainLayout
    case 'auth':
      return AuthLayout
    default:
      return MainLayout
  }
})
</script>

<template>
  <component :is="layoutComponent" :key="route.meta.layout || 'default'">
    <router-view></router-view>
  </component>
</template>

<style>
* {
  box-sizing: border-box;
}

html,
body,
#app {
  margin: 0;
  padding: 0;
  min-height: 100%;
  font-family: Arial, Helvetica, sans-serif;
  background: #0f172a;
  color: #e2e8f0;
}

a {
  text-decoration: none;
  color: inherit;
}

button,
input {
  font: inherit;
}
</style>