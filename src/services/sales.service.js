import api from "./api"

export const salesService = {
  create: (data) => api.post("/sales", data),
  getAll: (params) => api.get("/sales", { params }),
  getStats: (period) => api.get("/sales/stats", { params: { period } }),
  getAgentStats: (agentId, period) => api.get(`/sales/agent/${agentId}`, { params: { period } }),
}
