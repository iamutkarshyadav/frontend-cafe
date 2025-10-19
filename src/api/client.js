import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || ''

export const api = axios.create({ baseURL })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cafe_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status
    if (status === 401 || status === 403) {
      localStorage.removeItem('cafe_token')
      if (ADMIN_URL) {
        location.assign(`${ADMIN_URL.replace(/\/$/, '')}/login`)
      } else if (!location.pathname.startsWith('/admin/login')) {
        location.assign('/admin/login')
      }
    }
    return Promise.reject(err)
  }
)
