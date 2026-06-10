import api from "./api"

export const storesService = {
  getAll: (params) => api.get("/stores", { params }),
  getById: (id) => api.get(`/stores/${id}`),
  create: (data) => api.post("/stores", data),
  update: (id, data) => api.put(`/stores/${id}`, data),
  delete: (id) => api.delete(`/stores/${id}`),
  checkIn: (id, data) => api.post(`/stores/${id}/checkin`, data),
  getRoute: () => api.get("/stores/route/today"),
}
