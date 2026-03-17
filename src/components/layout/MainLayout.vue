<script setup>
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
</script>

<template>
  <div class="main-layout">
    <AppHeader />

    <div class="main-layout__body">
      <AppSidebar />

      <main class="main-layout__content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.main-layout {
  min-height: 100vh;
  background: #0f172a;
}

.main-layout__body {
  display: flex;
  min-height: calc(100vh - 70px);
}

.main-layout__content {
  flex: 1;
  padding: 24px;
  background: #111827;
}
</style>