<script setup>
//fieldErrors: email, password
//generalError: API/Firebase’den gelen hata
import { ref } from 'vue'
//import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/modules/auth'
import { useFavoritesStore } from '@/stores/modules/favorites'  

const authStore = useAuthStore()
const favoritesStore = useFavoritesStore()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const fieldErrors = ref({
  email: '',
  password: '',
  confirmPassword: ''
})
const generalError = ref('')

//const store = useStore()
const router = useRouter()

async function submitRegister() {
  fieldErrors.value = {
    email: '',
    password: '',
    confirmPassword: ''
  }
  generalError.value = ''

  if (!email.value) {
    fieldErrors.value.email = 'E-posta zorunludur.'
  }

  if (!password.value) {
    fieldErrors.value.password = 'Şifre zorunludur.'
  } else if (password.value.length < 6) {
    fieldErrors.value.password = 'Şifre en az 6 karakter olmali.'
  }

  if (!confirmPassword.value) {
    fieldErrors.value.confirmPassword = 'Şifre tekrar zorunludur.'
  } else if (password.value !== confirmPassword.value) {
    fieldErrors.value.confirmPassword = 'Şifreler eşleşmiyor.'
  }

  if (
    fieldErrors.value.email ||
    fieldErrors.value.password ||
    fieldErrors.value.confirmPassword
  ) {
    return
  }

  try {
    await authStore.register({
      email: email.value,
      password: password.value
    })

    await authStore.login({
      email: email.value,
      password: password.value
    })

    await favoritesStore.loadFavorites()

    router.push('/movies')

  } catch (error) {
    generalError.value = error.message || 'Kayit olurken bir hata olustu.'
  }
}
</script>

<template>
  <section class="auth-page">
    <h2>Register</h2>
    <p>Create your account.</p>

    <form class="auth-form" @submit.prevent="submitRegister">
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

      <div class="form-control">
        <label for="confirmPassword">Confirm Password</label>
        <input id="confirmPassword" v-model="confirmPassword" type="password" />
        <p v-if="fieldErrors.confirmPassword" class="field-error">{{ fieldErrors.confirmPassword }}</p>
      </div>

      <p v-if="generalError" class="error-message">
        {{ generalError }}
      </p>

      <button type="submit" class="auth-button">Register</button>
    </form>

    <p class="auth-switch">
      Already have an account?
      <router-link to="/login">Login</router-link>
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

.auth-switch {
  margin-top: 20px;
  font-size: 14px;
}

.auth-switch a {
  color: #818cf8;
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

</style>