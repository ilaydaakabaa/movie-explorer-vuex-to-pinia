<script setup>
import { computed } from 'vue'
//import { useStore } from 'vuex'
import MovieList from '../components/movies/MovieList.vue'
import { useFavoritesStore } from '@/stores/modules/favorites'

//const store = useStore()
const  favoritesStore = useFavoritesStore()

const favoriteMovies = computed(() => {
  //return store.getters['favorites/favorites']
  return favoritesStore.favorites
})
</script>

<template>
  <section class="favorites-page">
    <div class="favorites-page__header">
      <div>
        <h1 class="favorites-page__title">My Favorites</h1>
        <p class="favorites-page__subtitle">
          Your saved favorite movies will appear here.
        </p>
      </div>
    </div>

    <MovieList
      v-if="favoriteMovies.length > 0"
      :movies="favoriteMovies"
    />

    <div v-else class="favorites-page__empty">
      You have no favorite movies yet.
    </div>
  </section>
</template>

<style scoped>
.favorites-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.favorites-page__header {
  padding: 24px;
  border-radius: 18px;
  background: #1e293b;
  border: 1px solid #334155;
}

.favorites-page__title {
  margin: 0 0 8px;
  font-size: 32px;
  color: #f8fafc;
}

.favorites-page__subtitle {
  margin: 0;
  color: #94a3b8;
}

.favorites-page__empty {
  padding: 32px;
  border-radius: 18px;
  background: #1e293b;
  border: 1px solid #334155;
  color: #cbd5e1;
  text-align: center;
}
</style>