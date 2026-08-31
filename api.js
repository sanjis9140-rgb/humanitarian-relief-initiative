import axios from 'axios'

// In development, Vite proxies /api to the backend (see vite.config.js).
// In production, set VITE_API_BASE_URL to the deployed backend URL.
const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

export const api = axios.create({ baseURL })

export function getAdminToken() {
  return localStorage.getItem('hri_admin_token')
}

export function setAdminToken(token) {
  localStorage.setItem('hri_admin_token', token)
}

export function clearAdminToken() {
  localStorage.removeItem('hri_admin_token')
}

api.interceptors.request.use((config) => {
  const token = getAdminToken()
  if (token && config.url?.startsWith('/admin')) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
