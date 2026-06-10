import api from "./api"

export const agentsService = {
  getAll: (params) => api.get("/agents", { params }),
  getById: (id) => api.get(`/agents/${id}`),
  create: (data) => api.post("/agents", data),
  update: (id, data) => api.put(`/agents/${id}`, data),
  delete: (id) => api.delete(`/agents/${id}`),
  updateLocation: (lat, lng) => api.post("/agents/location", { lat, lng }),
  getStats: (id) => api.get(`/agents/${id}/stats`),
}
