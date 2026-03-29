<script setup>
import { computed } from 'vue';
import { useAuthStore } from '@/stores/modules/auth';
const authStore = useAuthStore();

const activeUser = computed(() => {
  const name = authStore.user?.email

  if (!name) return null
  return name.split('@')[0]
})

</script>
<template>
  <div>
    <h1>Home</h1>
    <p>Welcome, {{ activeUser }}!</p>

  </div>
</template>