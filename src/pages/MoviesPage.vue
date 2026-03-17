<script setup>
import { ref, computed } from 'vue'
import MovieList from '../components/movies/MovieList.vue'
import { movies } from '../data/movies'
const searchTerm = ref('')



const filteredMovies = computed(() => {
  return movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.value.toLowerCase())
  )
})
</script>

<template>
   <section class="movies-page">
    <div class="movies-page__header">
      <div>
        <h1 class="movies-page__title">Discover Movies</h1>
        <p class="movies-page__subtitle">
          Browse popular titles and explore movie details.
        </p>
      </div>

      <input
        v-model="searchTerm"
        type="text"
        placeholder="Search by title..."
        class="movies-page__search"
      />
    </div>

    <MovieList v-if="filteredMovies.length > 0" :movies="filteredMovies" />

    <div v-else class="movies-page__empty">
      No movies found for "{{ searchTerm }}"
    </div>
  </section>
</template>

<style scoped>
.movies-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.movies-page__header {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  padding: 24px;
  border-radius: 18px;
  background: #1e293b;
  border: 1px solid #334155;
}

.movies-page__title {
  margin: 0 0 8px;
  font-size: 32px;
  color: #f8fafc;
}

.movies-page__subtitle {
  margin: 0;
  color: #94a3b8;
}

.movies-page__search {
  min-width: 280px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #f8fafc;
  outline: none;
}

.movies-page__search::placeholder {
  color: #94a3b8;
}

.movies-page__empty {
  padding: 32px;
  border-radius: 18px;
  background: #1e293b;
  border: 1px solid #334155;
  color: #cbd5e1;
  text-align: center;
}
</style>