<script setup>
import { computed } from 'vue'
//import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/modules/auth'
import { useFavoritesStore } from '@/stores/modules/favorites'

const authStore = useAuthStore()
const favoritesStore = useFavoritesStore()
const router = useRouter()

// const email = computed(() => store.getters['auth/email'])
// const isAuthenticated = computed(() => store.getters['auth/isAuthenticated'])
// const favoriteMovies = computed(() => store.getters['favorites/favorites'])
const email = computed(() => authStore.email)
const isAuthenticated = computed(() => authStore.isAuthenticated)
const favoriteMovies = computed(() => favoritesStore.favorites)
const favoriteCount = computed(() => favoriteMovies.value.length)

const avatarLetter = computed(() => {
  if (!email.value) {
    return '?'
  }

  return email.value.charAt(0).toUpperCase()
})

function logout() {
  //store.dispatch('auth/logout')
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <section class="profile-page">
    <div class="profile-page__hero">
      <div class="profile-page__avatar">
        {{ avatarLetter }}
      </div>

      <div class="profile-page__hero-content">
        <h1 class="profile-page__title">My Profile</h1>
        <p class="profile-page__subtitle">
          Manage your account and view your activity.
        </p>
      </div>
    </div>

    <div class="profile-page__grid">
      <div class="profile-card">
        <h2 class="profile-card__title">Account Information</h2>

        <div class="profile-info">
          <div class="profile-info__row">
            <span class="profile-info__label">Email</span>
            <span class="profile-info__value">{{ email || 'No email found' }}</span>
          </div>

          <div class="profile-info__row">
            <span class="profile-info__label">Status</span>
            <span
              class="profile-info__value"
              :class="{ 'profile-info__value--active': isAuthenticated }"
            >
              {{ isAuthenticated ? 'Authenticated' : 'Logged out' }}
            </span>
          </div>
        </div>
      </div>

      <div class="profile-card">
        <h2 class="profile-card__title">Activity Overview</h2>

        <div class="stats-grid">
          <div class="stat-box">
            <span class="stat-box__number">{{ favoriteCount }}</span>
            <span class="stat-box__label">Favorite Movies</span>
          </div>

          <div class="stat-box">
            <span class="stat-box__number">{{ isAuthenticated ? 1 : 0 }}</span>
            <span class="stat-box__label">Active Session</span>
          </div>
        </div>
      </div>
    </div>

    <div class="profile-card">
      <h2 class="profile-card__title">Quick Actions</h2>

      <div class="profile-actions">
        <router-link to="/favorites" class="profile-actions__link">
          Go to Favorites
        </router-link>

        <router-link to="/movies" class="profile-actions__link profile-actions__link--secondary">
          Browse Movies
        </router-link>

        <button class="profile-actions__button" @click="logout">
          Logout
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.profile-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.profile-page__hero {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 28px;
  border-radius: 18px;
  background: #1e293b;
  border: 1px solid #334155;
}

.profile-page__avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #4f46e5;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 700;
}

.profile-page__hero-content {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.profile-page__title {
  margin: 0;
  font-size: 32px;
  color: #f8fafc;
}

.profile-page__subtitle {
  margin: 0;
  color: #94a3b8;
}

.profile-page__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.profile-card {
  padding: 24px;
  border-radius: 18px;
  background: #1e293b;
  border: 1px solid #334155;
}

.profile-card__title {
  margin: 0 0 20px;
  font-size: 22px;
  color: #f8fafc;
}

.profile-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.profile-info__row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.profile-info__label {
  font-size: 13px;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.profile-info__value {
  color: #e2e8f0;
  font-size: 16px;
  word-break: break-word;
}

.profile-info__value--active {
  color: #34d399;
  font-weight: 600;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.stat-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  border-radius: 14px;
  background: #0f172a;
  border: 1px solid #334155;
}

.stat-box__number {
  font-size: 28px;
  font-weight: 700;
  color: #f8fafc;
}

.stat-box__label {
  color: #94a3b8;
  font-size: 14px;
}

.profile-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.profile-actions__link,
.profile-actions__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 16px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.profile-actions__link {
  background: #4f46e5;
  color: #ffffff;
}

.profile-actions__link:hover {
  background: #4338ca;
}

.profile-actions__link--secondary {
  background: #111827;
  border: 1px solid #334155;
}

.profile-actions__link--secondary:hover {
  background: #1f2937;
}

.profile-actions__button {
  border: none;
  background: #ef4444;
  color: #ffffff;
}

.profile-actions__button:hover {
  background: #dc2626;
}

@media (max-width: 900px) {
  .profile-page__grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .profile-page__hero {
    align-items: flex-start;
  }
}
</style>