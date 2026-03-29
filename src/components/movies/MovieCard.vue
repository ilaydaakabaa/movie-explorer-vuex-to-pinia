<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '@/stores/modules/favorites'
import { useWatchLatersStore } from '@/stores/modules/later'

const favoritesStore = useFavoritesStore()
// const store = useStore()
const watchLatersStore = useWatchLatersStore()

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
  //defineProps: Burada parent componentten veri alıyoruz.Yani bu component kendi film verisini üretmiyor.Dışarıdan geliyor

})

const isFavorite = computed(() => {
  //return store.getters['favorites/isFavorite'](props.movie.id)
  return favoritesStore.isFavorite(props.movie.id)
})
const isWatchLater = computed(() => {
  return watchLatersStore.isWatchLater(props.movie.id)
})

function toggleFavorite() {
  favoritesStore.toggleFavorite(props.movie)
}

function toggleWatchLater() {
  watchLatersStore.toggleWatchLater(props.movie)
}
</script>

<template>
  <article class="movie-card">
    <div class="movie-card__image-wrapper">
      <img :src="movie.poster" :alt="movie.title" class="movie-card__image" />
    </div>

    <div class="movie-card__content">
      <h3 class="movie-card__title">{{ movie.title }}</h3>

      <p class="movie-card__meta">
        <span>{{ movie.year }}</span>
        <span>⭐ {{ movie.rating }}</span>
      </p>

      <p class="movie-card__description">
        {{ movie.description }}
      </p>

      <!-- <button class="favorite-button" @click="toggleFavorite">
        {{ isFavorite ? '⭐ Remove Favorite' : '☆ Add Favorite' }}
      </button> -->
      <div class="movie-card__actions">
        <button class="favorite-button" @click="toggleFavorite">
          {{ isFavorite ? '⭐ Remove Favorite' : '☆ Add Favorite' }}
        </button>

        <button class="watch-later-button" @click="toggleWatchLater">
          {{ isWatchLater ? '🕒 Remove Watch Later' : '🕒 Add Watch Later' }}
        </button>
      </div>

      <router-link :to="`/movie/${movie.id}`" class="movie-card__button">
        View Details
      </router-link>
    </div>
  </article>
</template>

<style scoped>
.movie-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 18px;
  background: #1e293b;
  border: 1px solid #334155;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.movie-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 35px rgba(0, 0, 0, 0.28);
}

.movie-card__image-wrapper {
  width: 100%;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  background: #0f172a;
}

.movie-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.movie-card__content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px;
}

.movie-card__title {
  margin: 0;
  font-size: 20px;
  color: #f8fafc;
}

.movie-card__meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin: 0;
  color: #cbd5e1;
  font-size: 14px;
}

.movie-card__description {
  margin: 0;
  color: #94a3b8;
  line-height: 1.5;
  font-size: 14px;
  min-height: 63px;
}

.movie-card__actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.movie-card__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: auto;
  padding: 12px 16px;
  border-radius: 10px;
  background: #4f46e5;
  color: #ffffff;
  font-weight: 600;
  transition: background 0.2s ease;
}

.movie-card__button:hover {
  background: #4338ca;
}

.favorite-button {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #111827;
  color: #f8fafc;
  cursor: pointer;
  transition: background 0.2s;
}

.favorite-button:hover {
  background: #1f2937;
}

.watch-later-button:hover {
  background: #1f2937;
}
</style>