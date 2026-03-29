const DATABASE_URL = import.meta.env.VITE_FIREBASE_DATABASE_URL

import { defineStore } from 'pinia'
import { useAuthStore } from './auth'

async function parseJsonResponse(response) {
  const contentType = response.headers.get('content-type') || ''

  if (!contentType.includes('application/json')) {
    await response.text()
    throw new Error('Sunucudan JSON yerine HTML geldi. Firebase URL ayarını kontrol edin.')
  }

  return response.json()
}

export const useWatchLatersStore = defineStore('watchLaters', {
  state() {
    return {
      watchLaters: []
    }
  },

  getters: {
    isWatchLater(state) {
      return (movieId) => {
        return state.watchLaters.some((movie) => movie && movie.id === movieId)
      }
    }
  },

  actions: {
    setWatchLaters(watchLaters) {
      this.watchLaters = watchLaters
    },

    clearWatchLaters() {
      this.watchLaters = []
    },

    async loadWatchLaters() {
      const authStore = useAuthStore()
      const userId = authStore.userId
      const token = authStore.token

      if (!userId || !token) {
        this.clearWatchLaters()
        return
      }

      if (!DATABASE_URL) {
        throw new Error('Firebase DATABASE_URL is not defined. Please check your environment variables.')
      }

      const response = await fetch(
        `${DATABASE_URL}/watch-later/${userId}.json?auth=${token}`
      )

      const data = await parseJsonResponse(response)

      if (!response.ok) {
        throw new Error('Sonra izlenecekler alınamadı: ' + (data.error || 'Bilinmeyen hata'))
      }

      if (!data) {
        this.clearWatchLaters()
        return
      }

      const watchLatersArray = Object.values(data).filter(Boolean)
      this.setWatchLaters(watchLatersArray)
    },

    async addWatchLater(movie) {
      const authStore = useAuthStore()
      const userId = authStore.userId
      const token = authStore.token

      if (!userId || !token) {
        throw new Error('Watch later eklemek için giriş yapmalısınız.')
      }

      const response = await fetch(
        `${DATABASE_URL}/watch-later/${userId}/${movie.id}.json?auth=${token}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(movie)
        }
      )

      const data = await parseJsonResponse(response)

      if (!response.ok) {
        throw new Error('Sonra izlenecekler listesine eklenemedi: ' + (data.error || 'Bilinmeyen hata'))
      }

      const exists = this.watchLaters.some((m) => m && m.id === movie.id)
      if (!exists) {
        this.watchLaters.push(movie)
      }
    },

    async removeWatchLater(movieId) {
      const authStore = useAuthStore()
      const userId = authStore.userId
      const token = authStore.token

      if (!userId || !token) {
        throw new Error('Watch later silmek için giriş yapmalısınız.')
      }

      const response = await fetch(
        `${DATABASE_URL}/watch-later/${userId}/${movieId}.json?auth=${token}`,
        {
          method: 'DELETE'
        }
      )

      if (!response.ok) {
        throw new Error('Sonra izlenecekler listesinden silinemedi.')
      }

      this.watchLaters = this.watchLaters.filter(
        (movie) => movie && movie.id !== movieId
      )
    },

    async toggleWatchLater(movie) {
      const isLater = this.isWatchLater(movie.id)

      if (isLater) {
        await this.removeWatchLater(movie.id)
      } else {
        await this.addWatchLater(movie)
      }
    }
  }
})