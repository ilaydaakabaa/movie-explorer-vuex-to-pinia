const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY
import { defineStore } from 'pinia'
const FIREBASE_ERROR_MESSAGES = {
  EMAIL_EXISTS: 'Bu e-posta adresi zaten kayıtlı.',
  EMAIL_NOT_FOUND: 'Bu e-posta adresi ile kullanıcı bulunamadı.',
  INVALID_PASSWORD: 'Şifre hatalı.',
  USER_DISABLED: 'Bu kullanıcı devre dışı bırakılmış.',
  INVALID_LOGIN_CREDENTIALS: 'E-posta veya şifre hatalı.'
}

function calculateExpirationTime(expiresIn) {
  return new Date().getTime() + Number(expiresIn) * 1000
}

function getFirebaseErrorMessage(errorData) {
  let code = errorData

  if (typeof errorData === 'object' && errorData !== null) {
    code = errorData.message || errorData.code || 'UNKNOWN_ERROR'
  }

  const cleanCode = String(code).trim().toUpperCase()

  return FIREBASE_ERROR_MESSAGES[cleanCode] || 'Bir hata oluştu. Lütfen tekrar deneyin.'
}

async function parseJsonResponse(response) {
  const contentType = response.headers.get('content-type') || ''

  if (!contentType.includes('application/json')) {
    await response.text()
    throw new Error('Sunucudan JSON yerine HTML geldi.')
  }

  return response.json()
}

//export default {
  // namespaced: true,
export const useAuthStore = defineStore('auth', {
  state() {
    return {
      token: null,
      userId: null,
      email: null,
      refreshToken: null
    }
  },

  // mutations: {
  //   setUser(state, payload) {
  //     state.token = payload.token
  //     state.userId = payload.userId
  //     state.email = payload.email || null
  //     state.refreshToken = payload.refreshToken
  //   },
  //   clearUser(state) {
  //     state.token = null
  //     state.userId = null
  //     state.email = null
  //     state.refreshToken = null
  //   }
  // },

  actions: {
    setUser(payload) {
      this.token = payload.token
      this.userId = payload.userId
      this.email = payload.email || null
      this.refreshToken = payload.refreshToken
    },
       clearUser() {
      this.token = null
      this.userId = null
      this.email = null
      this.refreshToken = null
    },
    // async register({ commit }, payload)  => vuex
    async register( payload) {
      const response = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: payload.email,
            password: payload.password,
            returnSecureToken: true
          })
        }
      )

      const data = await parseJsonResponse(response)

      if (!response.ok) {
        const errorMessage = getFirebaseErrorMessage(data.error)
        throw new Error(errorMessage)
      }

      const expirationTime = calculateExpirationTime(data.expiresIn)

      localStorage.setItem('token', data.idToken)
      localStorage.setItem('userId', data.localId)
      localStorage.setItem('email', data.email)
      localStorage.setItem('refreshToken', data.refreshToken)
      localStorage.setItem('tokenExpiration', expirationTime.toString())

      // commit('setUser', {
      //   token: data.idToken,
      //   userId: data.localId,
      //   email: data.email,
      //   refreshToken: data.refreshToken
      // })
      this.setUser({
        token: data.idToken,
        userId: data.localId,
        email: data.email,
        refreshToken: data.refreshToken
      })
    
    },

    async login( payload) {

      const response = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: payload.email,
            password: payload.password,
            returnSecureToken: true
          })
        }
      )

      const data = await parseJsonResponse(response)

      if (!response.ok) {
        const errorMessage = getFirebaseErrorMessage(data.error)
        throw new Error(errorMessage)
      }

      const expirationTime = calculateExpirationTime(data.expiresIn)

      localStorage.setItem('token', data.idToken)
      localStorage.setItem('userId', data.localId)
      localStorage.setItem('email', data.email)
      localStorage.setItem('refreshToken', data.refreshToken)
      localStorage.setItem('tokenExpiration', expirationTime.toString())

      this.setUser( {
        token: data.idToken,
        userId: data.localId,
        email: data.email,
        refreshToken: data.refreshToken
      })
    },

    logout() {
      localStorage.removeItem('token')
      localStorage.removeItem('userId')
      localStorage.removeItem('email')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('tokenExpiration')
      // commit('clearUser')
      this.clearUser()
    },

    // tryLogin({ commit }) {
    tryLogin() {
      //login ve trylogin içinde timer başlatıp   yeni bi auto logout actionu oluşturup token süresi dolunca otomatik logout yapabiliriz
      const token = localStorage.getItem('token')
      const userId = localStorage.getItem('userId')
      const email = localStorage.getItem('email')
      const refreshToken = localStorage.getItem('refreshToken')
      const tokenExpiration = localStorage.getItem('tokenExpiration')

      if (!token || !userId || !tokenExpiration) {
        return
      }

      const expirationTime = Number(tokenExpiration)
      const now = new Date().getTime()

      if (now > expirationTime) {
        // commit('clearUser')
        this.clearUser()
        return
      }

      // commit('setUser', {
      //   token,
      //   userId,
      //   email,
      //   refreshToken
      // })
      this.setUser({
        token,
        userId,
        email,
        refreshToken
      })
    }
  },

  getters: {
    // token(state) {
    //   return state.token
    // },
    // userId(state) {
    //   return state.userId
    // },
    // email(state) {
    //   return state.email
    // },
    // refreshToken(state) {
    //   return state.refreshToken
    // },
    isAuthenticated(state) {
      return !!state.token
    }
  }
})