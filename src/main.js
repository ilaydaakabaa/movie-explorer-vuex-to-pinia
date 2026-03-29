import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from './router'
import { useAuthStore } from './stores/modules/auth'
import { useFavoritesStore } from './stores/modules/favorites'

//VUEX
// async function bootstrap() {  
//   await store.dispatch('auth/tryLogin')

//   if (store.getters['auth/isAuthenticated']) {
//     await store.dispatch('favorites/loadFavorites')
//   }

//   createApp(App).use(store).use(router).mount('#app')
// }


// bootstrap()

async function bootstrap() {
  const app = createApp(App)
  const pinia = createPinia()

  app.use(pinia)
  app.use(router)

  const authStore = useAuthStore()
  const favoritesStore = useFavoritesStore()

  authStore.tryLogin()

  if (authStore.isAuthenticated) {
    await favoritesStore.loadFavorites()
  }

  app.mount('#app')
}

bootstrap()