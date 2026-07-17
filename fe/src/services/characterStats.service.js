import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

export const characterStatsApi = {
  getAll: () => api.get('/character-stats'),
  getById: (id) => api.get(`/character-stats/${id}`),
  getByCharacterId: (characterId) => api.get(`/character-stats/character/${characterId}`),
  create: (data) => api.post('/character-stats', data),
  update: (id, data) => api.put(`/character-stats/${id}`, data),
  delete: (id) => api.delete(`/character-stats/${id}`)
}
