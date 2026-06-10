import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
})

// Request interceptor — attach JWT token
api.interceptors.request.use(
  (config) => {
    const raw = localStorage.getItem("st_user_data")
    if (raw) {
      try {
        const user = JSON.parse(raw)
        if (user?.token) config.headers.Authorization = `Bearer ${user.token}`
      } catch (_) {}
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor — handle 401
api.interceptors.response.use(
  (res) => res.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("st_user_data")
      window.location.href = "/login"
    }
    const msg = error.response?.data?.message || error.message || "Xatolik yuz berdi"
    return Promise.reject(new Error(msg))
  }
)

export default api
