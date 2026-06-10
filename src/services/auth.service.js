import api from "./api"

export const authService = {
  login: (login, password) => api.post("/auth/login", { login, password }),
  logout: () => api.post("/auth/logout"),
  me: () => api.get("/auth/me"),
  changePassword: (old_password, new_password) =>
    api.put("/auth/change-password", { old_password, new_password }),
}
