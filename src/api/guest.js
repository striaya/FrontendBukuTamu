import api from './axios'

export const guestService = {
  getAll: () => api.get('/guests'),
  getOne: (id) => api.get(`/guests/${id}`),
  create: (data) => api.post('/guests', data),
  update: (id, data) => api.put(`/guests/${id}`, data),
  delete: (id) => api.delete(`/guests/${id}`),
}
