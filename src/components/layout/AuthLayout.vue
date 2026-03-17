<template>
  <div class="auth-layout">
    <div class="auth-layout__overlay">
      <div class="auth-layout__box">
        <div class="auth-layout__brand">
          <h1>CineLyd</h1>
          <p>Discover movies, save favorites, build your watch world.</p>
        </div>

        <div class="auth-layout__card">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(239, 68, 68, 0.2)),
    #020617;
  padding: 24px;
}

.auth-layout__overlay {
  width: 100%;
  max-width: 1100px;
}

.auth-layout__box {
  display: grid;
  grid-template-columns: 1fr 420px;
  gap: 32px;
  align-items: center;
}

.auth-layout__brand h1 {
  margin: 0 0 12px;
  font-size: 48px;
  color: #f8fafc;
}

.auth-layout__brand p {
  margin: 0;
  max-width: 480px;
  color: #cbd5e1;
  line-height: 1.6;
  font-size: 18px;
}

.auth-layout__card {
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.15);
  border-radius: 18px;
  padding: 32px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}

@media (max-width: 900px) {
  .auth-layout__box {
    grid-template-columns: 1fr;
  }

  .auth-layout__brand {
    text-align: center;
  }

  .auth-layout__brand h1 {
    font-size: 36px;
  }

  .auth-layout__brand p {
    margin: 0 auto;
  }
}
</style>