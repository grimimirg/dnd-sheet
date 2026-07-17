import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

export const characterApi = {
  getAll: () => api.get('/character'),
  getById: (id) => api.get(`/character/${id}`),
  create: (data) => api.post('/character', data),
  update: (id, data) => api.put(`/character/${id}`, data),
  delete: (id) => api.delete(`/character/${id}`)
}
