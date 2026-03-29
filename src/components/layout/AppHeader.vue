<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const searchTerm = ref('')

const isAuthenticated = computed(() => authStore.isAuthenticated)

function logout() {
  authStore.logout()
  router.push('/login')
}


</script>

<template>
  <header class="header">
    <div class="header__left">
      <router-link to="/" class="header__logo">CineLyd</router-link>
    </div>

    <div class="header__center">
      <input
        v-model="searchTerm"
        type="text"
        placeholder="Search movies..."
        class="header__search"
      />
    </div>

    <div class="header__right">
      <template v-if="!isAuthenticated">
      <router-link to="/login" class="header__link">Login</router-link>
      </template>
      <template v-else>
        <router-link to="/profile" class="header__link">Profile</router-link>
        <button @click="logout" class="header__logout">Logout</button>
      </template>
    </div>
  </header>
</template>

<style scoped>
.header {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #0b1220;
  border-bottom: 1px solid #1e293b;
}

.header__left,
.header__right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.header__center {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 0 24px;
}

.header__logo {
  font-size: 22px;
  font-weight: 700;
  color: #f8fafc;
}

.header__search {
  width: 100%;
  max-width: 420px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid #334155;
  outline: none;
  background: #111827;
  color: #e2e8f0;
}

.header__search::placeholder {
  color: #94a3b8;
}

.header__link {
  color: #cbd5e1;
  transition: 0.2s;
}

.header__link:hover {
  color: #ffffff;
}

.header__logout {
  padding: 10px 16px;
  border: none;
  border-radius: 10px;
  background: #ef4444;
  color: white;
  cursor: pointer;
}

.header__logout:hover {
  background: #dc2626;
}

@media (max-width: 768px) {
  .header {
    flex-wrap: wrap;
    height: auto;
    gap: 12px;
    padding: 16px;
  }

  .header__center {
    order: 3;
    width: 100%;
    padding: 0;
  }

  .header__search {
    max-width: 100%;
  }
}
</style>