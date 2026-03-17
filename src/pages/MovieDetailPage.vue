<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import  {movies}  from '../data/movies'

const route = useRoute()

const movie = computed(() => {
  return movies.find((item) => item.id === Number(route.params.id))
})
</script>

<template>
  <section v-if="movie" class="movie-detail">
    <img :src="movie.poster" :alt="movie.title" class="movie-detail__image" />

    <div class="movie-detail__content">
      <h1 class="movie-detail__title">{{ movie.title }}</h1>
      <p class="movie-detail__meta">{{ movie.year }} • ⭐ {{ movie.rating }}</p>
      <p class="movie-detail__description">{{ movie.description }}</p>
    </div>
  </section>

  <section v-else class="movie-detail__empty">
    Movie not found.
  </section>
</template>

<style scoped>
.movie-detail {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 32px;
  padding: 24px;
  border-radius: 18px;
  background: #1e293b;
  border: 1px solid #334155;
}

.movie-detail__image {
  width: 100%;
  border-radius: 16px;
  object-fit: cover;
}

.movie-detail__content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.movie-detail__title {
  margin: 0;
  font-size: 36px;
  color: #f8fafc;
}

.movie-detail__meta {
  margin: 0;
  color: #cbd5e1;
  font-size: 18px;
}

.movie-detail__description {
  margin: 0;
  color: #94a3b8;
  line-height: 1.7;
  font-size: 16px;
}

.movie-detail__empty {
  padding: 32px;
  border-radius: 18px;
  background: #1e293b;
  border: 1px solid #334155;
  text-align: center;
  color: #cbd5e1;
}

@media (max-width: 900px) {
  .movie-detail {
    grid-template-columns: 1fr;
  }

  .movie-detail__title {
    font-size: 28px;
  }
}
</style>