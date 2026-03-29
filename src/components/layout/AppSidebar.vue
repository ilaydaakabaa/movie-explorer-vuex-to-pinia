<template>
  <aside class="sidebar">
    <nav class="sidebar__nav">
      <router-link to="/" class="sidebar__link">Home</router-link>
      <router-link to="/movies" class="sidebar__link">Movies</router-link>
      <router-link to="/favorites" class="sidebar__link">Favorites</router-link>
      <router-link to="/profile" class="sidebar__link">Profile</router-link>
      <router-link to="/watch-later" class="sidebar__link">Watch Later</router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 220px;
  background: #0b1220;
  border-right: 1px solid #1e293b;
  padding: 24px 16px;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sidebar__link {
  padding: 12px 14px;
  border-radius: 10px;
  color: #cbd5e1;
  transition: 0.2s;
}

.sidebar__link:hover {
  background: #172033;
  color: #ffffff;
}

.sidebar__link.router-link-active {
  background: #4f46e5;
  color: #ffffff;
  font-weight: 600;
}

@media (max-width: 768px) {
  .sidebar {
    display: none;
  }
}
</style>