import api from "./api"

export const debtService = {
  getAll: (params) => api.get("/debts", { params }),
  getById: (id) => api.get(`/debts/${id}`),
  markPaid: (id) => api.patch(`/debts/${id}/paid`),
  sendSMS: (id) => api.post(`/debts/${id}/sms`),
  sendSMSBulk: (ids) => api.post("/debts/sms/bulk", { ids }),
}
