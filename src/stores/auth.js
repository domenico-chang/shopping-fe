import { defineStore } from 'pinia'

const USER_STORAGE_KEY = 'shopping-auth-user'
const TOKEN_STORAGE_KEY = 'shopping-auth-token'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || 'null'),
    token: localStorage.getItem(TOKEN_STORAGE_KEY) || null,
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token && state.user),
  },

  actions: {
    setAuth(payload) {
      const user = payload?.user ?? payload?.User ?? payload ?? null
      const token = payload?.token ?? payload?.Token ?? null

      this.user = user
      this.token = token

      if (token) {
        localStorage.setItem(TOKEN_STORAGE_KEY, token)
      } else {
        localStorage.removeItem(TOKEN_STORAGE_KEY)
      }

      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
      } else {
        localStorage.removeItem(USER_STORAGE_KEY)
      }
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem(USER_STORAGE_KEY)
      localStorage.removeItem(TOKEN_STORAGE_KEY)
    },
  },
})
