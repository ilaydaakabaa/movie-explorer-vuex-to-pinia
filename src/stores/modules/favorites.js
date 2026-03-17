const DATABASE_URL = import.meta.env.VITE_FIREBASE_DATABASE_URL

import { defineStore } from 'pinia'
import { useAuthStore } from './auth'

async function parseJsonResponse(response) {
  const contentType = response.headers.get('content-type') || ''

  if (!contentType.includes('application/json')) {
    await response.text()
    throw new Error('Sunucudan JSON yerine HTML geldi. Firebase URL ayarini kontrol edin.')
  }

  return response.json()
}

//export default {
  //namespaced: true,

export const useFavoritesStore = defineStore('favorites', {

  state() {
    return {
      favorites: []
    }
  },

  getters: {
    // favorites(state) {
    //   return state.favorites
    // },

    isFavorite: (state) => (movieId) => {
      return state.favorites.some((movie) => movie && movie.id === movieId)
    }
  },

  // mutations: {
  //   setFavorites(state, favorites) {
  //     state.favorites = favorites
  //   },
  //   addFavorite(state, movie) {
  //     const exist = state.favorites.some((m) => m.id === movie.id)
  //     if (!exist) {
  //       state.favorites.push(movie)
  //     }
  //   },
  //   removeFavorite(state, movieId) {
  //     state.favorites = state.favorites.filter((movie) => movie.id !== movieId)
  //   },
  //   clearFavorites(state) {
  //     state.favorites = []
  //   }

  // },

  actions: {
    setFavorites(favorites) {
      this.favorites = favorites
    },
    clearFavorites() {
      this.favorites = []
    },

    async loadFavorites() {
      const authStore = useAuthStore()
      const userId = authStore.userId
      const token = authStore.token

      if (!userId || !token) {
        this.clearFavorites()
        return
      }

      if (!DATABASE_URL) {
        throw new Error('VITE_FIREBASE_DATABASE_URL tanimli degil.')
      }

      const response = await fetch(`${DATABASE_URL}/favorites/${userId}.json?auth=${token}`)

      const data = await parseJsonResponse(response)

      if (!response.ok) {
        throw new Error('Favoriler alınmadı')
      }

      if (!data) {
        this.setFavorites([])
        return
      }

      const favoritesArray = Object.values(data).filter(Boolean)
      this.setFavorites(favoritesArray)
    },

    async addFavorite(movie) {
      const authStore = useAuthStore()
      const userId = authStore.userId
      const token = authStore.token

      const response = await fetch(`${DATABASE_URL}/favorites/${userId}/${movie.id}.json?auth=${token}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(movie)
      })

      if (!response.ok) {
        throw new Error('Favorilere eklenemedi')
      }

      const exist = this.favorites.some((m) => m && m.id === movie.id)
      if (!exist) {
        this.favorites.push(movie)
      }
    },

    async removeFavorite(movieId) {
      const authStore = useAuthStore()
      const userId = authStore.userId
      const token = authStore.token

      const response = await fetch(
        `${DATABASE_URL}/favorites/${userId}/${movieId}.json?auth=${token}`,
        {
          method: 'DELETE'
        }
      )

      if (!response.ok) {
        throw new Error('Favori silinemedi.')
      }

      this.favorites = this.favorites.filter((movie) => movie && movie.id !== movieId)
    },

    async toggleFavorite(movie) {
      const isFav = this.isFavorite(movie.id)

      if (isFav) {
        await this.removeFavorite(movie.id)
      } else {
        await this.addFavorite(movie)
      }
    }

  }
})