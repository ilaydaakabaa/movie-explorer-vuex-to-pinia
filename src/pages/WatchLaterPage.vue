<script setup>
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'
import { useWatchLatersStore } from '@/stores/modules/later'
import MovieList from '../components/movies/MovieList.vue'

const authStore = useAuthStore()
const watchLatersStore = useWatchLatersStore()

// giriş yapılmış mı
const isAuthenticated = computed(() => {
  return authStore.isAuthenticated
})

// watch later listesi
const watchLaterMovies = computed(() => {
  return watchLatersStore.watchLaters
})

// sayfa açılınca veriyi çek
onMounted(async () => {
  try {
    await watchLatersStore.loadwatchLaters()
  } catch (error) {
    console.error(error)
  }
})
</script>

<template>
  <div class="watch-later-page">

    <h1>Watch Later</h1>

    <!-- kullanıcı giriş yapmamışsa -->
    <p v-if="!isAuthenticated">
      Please login to see your watch later movies.
    </p>

    <!-- liste boşsa -->
    <p v-else-if="watchLaterMovies.length === 0">
      You don't have any movies in your watch later list.
    </p>

    <!-- film listesi -->
    <MovieList v-else :movies="watchLaterMovies" />

  </div>
</template>

<style scoped>
.watch-later-page {
  max-width: 900px;
  margin: auto;
  padding: 20px;
}
</style>