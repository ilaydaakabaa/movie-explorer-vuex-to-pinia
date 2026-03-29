import { createRouter, createWebHistory } from 'vue-router'
import FavoritesPage from '../pages/FavoritesPage.vue'
import ProfilePage from '../pages/ProfilePage.vue'
import { useAuthStore } from '../stores/modules/auth'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../pages/HomePage.vue'),
      meta: { layout: 'main' }
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../pages/LoginPage.vue'),
      meta: { layout: 'auth' }
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('../pages/RegisterPage.vue'),
      meta: { layout: 'auth' }
    },
    {
      path: '/movies',
      name: 'Movies',
      component: () => import('../pages/MoviesPage.vue'),
      meta: { layout: 'main' }
    },
    {
      path: '/movie/:id',
      name: 'MovieDetail',
      component: () => import('../pages/MovieDetailPage.vue'),
      meta: { layout: 'main' }
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: FavoritesPage,
      meta: { layout: 'main', requiresAuth: true  } //requiresAuth: true eklicez
    },
    {
      path: '/profile',
      name: 'profile',
      component: ProfilePage,
      meta: { layout: 'main',requiresAuth: true  } //requiresAuth: true eklicez
    },
    {
      path:'/watch-later',
      name:'watch-later',
      component: () => import('../pages/WatchLaterPage.vue'),
      meta: { layout: 'main' } //requiresAuth: true eklicez
    },
    {
      path: '/not-found',
      name: 'NotFound',
      component: () => import('../pages/NotFoundPage.vue'),
      meta: { layout: 'main' }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/not-found'
    }
  ]
})

router.beforeEach((to) => { // her sayfa geçişinden önce çalışır, router guard olarak kullanılır, auth durumunu kontrol eder ve gerekli yönlendirmeleri yapar
  // const isAuthenticated = store.getters['auth/isAuthenticated']
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated
  if (to.meta.requiresAuth && !isAuthenticated) {
    return('/login') // eğer sayfa auth gerektiriyorsa ve kullanıcı auth değilse login sayfasına yönlendir
  } else if (
    (to.path === '/login' || to.path === '/register') && 
    isAuthenticated
    // kullanıcı login olmuşsa login veya register sayfasına gitmeye çalışırsa anasayfaya yönlendir
  ) {
    return('/')
  } 
})

export default router