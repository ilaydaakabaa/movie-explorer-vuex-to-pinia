const DATABASE_URL = import.meta.env.VITE_FIREBASE_DATABASE_URL

async function parseJsonResponse(response) {
  const contentType = response.headers.get('content-type') || ''

  if (!contentType.includes('application/json')) {
    const text = await response.text()
    console.log('Favoriler endpoint JSON yerine şu cevabi dondurdu:', text)
    throw new Error('Sunucudan JSON yerine HTML geldi. Firebase URL ayarini kontrol edin.')
  }

  return response.json()
}

export default {
  namespaced: true,

  state() {
    return {
      favorites: []
    }
  },

  getters: {
    favorites(state) {
      return state.favorites
    },

    isFavorite: (state) => (movieId) => {
      return state.favorites.some((movie) => movie && movie.id === movieId)
    }
  },

  mutations: {
    setFavorites(state, favorites) {
      state.favorites = favorites
    },
    addFavorite(state, movie) {
      const exist = state.favorites.some((m) => m.id === movie.id)
      if (!exist) {
        state.favorites.push(movie)
      }
    },
    removeFavorite(state, movieId) {
      state.favorites = state.favorites.filter((movie) => movie.id !== movieId)
    },
    clearFavorites(state) {
      state.favorites = []
    }

  },

  actions: {
    async loadFavorites({ commit, rootGetters }) {
      const userId = rootGetters['auth/userId']
      const token = rootGetters['auth/token']

      if(!userId || !token) {
        commit('clearFavorites')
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

      if(!data) {
        commit('setFavorites', [])
        return  // Eğer data null ise boş bir dizi olarak set ediyoruz ve fonksiyonu sonlandırıyoruz
      }

      const favoritesArray = Object.values(data).filter(Boolean)
      commit('setFavorites', favoritesArray)

    },
    async addFavorite({ commit, rootGetters }, movie) {
      const userId = rootGetters['auth/userId']
      const token = rootGetters['auth/token']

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

      commit('addFavorite', movie)
    },

    async removeFavorite({ commit, rootGetters }, movieId) {
      const userId = rootGetters['auth/userId']
      const token = rootGetters['auth/token']

      const response = await fetch(
        `${DATABASE_URL}/favorites/${userId}/${movieId}.json?auth=${token}`,
        {
          method: 'DELETE'
        }
      )

      if (!response.ok) {
        throw new Error('Favori silinemedi.')
      }

      commit('removeFavorite', movieId)
    },
    async toggleFavorite({ getters, dispatch }, movie) {
      const isFav = getters.isFavorite(movie.id)

      if (isFav) {
        await dispatch('removeFavorite', movie.id)
      } else {
        await dispatch('addFavorite', movie)
      }
    }

  }
}