import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('cafe_token') : null,
  setToken: (token) => {
    localStorage.setItem('cafe_token', token)
    set({ token })
  },
  clearToken: () => {
    localStorage.removeItem('cafe_token')
    set({ token: null })
  }
}))
