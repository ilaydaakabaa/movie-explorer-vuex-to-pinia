<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'
import { useRouter } from 'vue-router'
import { useFavoritesStore } from '@/stores/modules/favorites'
const email = ref('')
const password = ref('')
const fieldErrors = ref({
  email: '',
  password: ''
})
const generalError = ref('')

// const store = useStore()
const authStore = useAuthStore()
const favoritesStore = useFavoritesStore()
const router = useRouter()

async function submitLogin() {
  fieldErrors.value = {
    email: '',
    password: ''
  }
  generalError.value = ''

  if (!email.value) {
    fieldErrors.value.email = 'E-posta zorunludur.'
  }

  if (!password.value) {
    fieldErrors.value.password = 'Sifre zorunludur.'
  }

  if (fieldErrors.value.email || fieldErrors.value.password) {
    return
  }

  try {
   // await store.dispatch('auth/login', {
    await authStore.login({
      email: email.value,
      password: password.value
    })

   // await store.dispatch('favorites/loadFavorites')
    await favoritesStore.loadFavorites()
    router.push('/movies')
  } catch (error) {
    generalError.value = error.message || 'Giris yapilirken bir hata olustu.'
  }
}


</script>

<template>
  <section class="auth-page">
    <h2>Login</h2>
    <p>Sign in to continue.</p>

    <form class="auth-form" @submit.prevent="submitLogin">
      <div class="form-control">
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" />
        <p v-if="fieldErrors.email" class="field-error">{{ fieldErrors.email }}</p>
      </div>

      <div class="form-control">
        <label for="password">Password</label>
        <input id="password" v-model="password" type="password" />
        <p v-if="fieldErrors.password" class="field-error">{{ fieldErrors.password }}</p>
      </div>

      <p v-if="generalError" class="error-message">
        {{ generalError }}
      </p>

      <button type="submit" class="auth-button">Login</button>
    </form>

    <p class="auth-switch">
      Don't have an account?
      <router-link to="/register">Register</router-link>
    </p>
  </section>
</template>

<style scoped>
.auth-page h2 {
  margin: 0 0 8px;
  color: #f8fafc;
}

.auth-page p {
  margin: 0 0 20px;
  color: #94a3b8;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-control {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-control label {
  color: #cbd5e1;
  font-size: 14px;
}

.form-control input {
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid #334155;
  background: #111827;
  color: #f8fafc;
  outline: none;
}

.auth-button {
  margin-top: 8px;
  padding: 12px 16px;
  border: none;
  border-radius: 10px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}

.error-message {
  padding: 12px 14px;
  border-radius: 10px;
  background: #7f1d1d;
  color: #fecaca;
  font-size: 14px;
  margin: 0;
}

.field-error {
  margin: 4px 0 0;
  color: #fca5a5;
  font-size: 13px;
}

.auth-switch {
  margin-top: 20px;
  font-size: 14px;
}

.auth-switch a {
  color: #818cf8;
}
</style>