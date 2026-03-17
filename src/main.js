import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './stores'

async function bootstrap() {
  await store.dispatch('auth/tryLogin')

  if (store.getters['auth/isAuthenticated']) {
    await store.dispatch('favorites/loadFavorites')
  }

  createApp(App).use(store).use(router).mount('#app')
}

bootstrap()