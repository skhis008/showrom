import axios from 'axios'
import type { ApiError } from '../types/mobil'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data
    let message: string =
      data?.message || error.message || 'Terjadi kesalahan saat menghubungi server.'

    if (data?.errors && typeof data.errors === 'object') {
      const first = Object.values<string | string[]>(data.errors).flat().find(Boolean)
      if (first) message = first
    }

    if (!error.response) {
      message = 'Tidak dapat terhubung ke server API. Pastikan backend sedang berjalan.'
    }

    const normalized = new Error(message) as ApiError
    normalized.errors = data?.errors || {}
    normalized.status = error.response?.status
    return Promise.reject(normalized)
  },
)

export default http
