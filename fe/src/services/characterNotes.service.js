import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

export const characterNotesApi = {
  getAll: () => api.get('/character-notes'),
  getById: (id) => api.get(`/character-notes/${id}`),
  getByCharacterId: (characterId) => api.get(`/character-notes/character/${characterId}`),
  create: (data) => api.post('/character-notes', data),
  update: (id, data) => api.put(`/character-notes/${id}`, data),
  delete: (id) => api.delete(`/character-notes/${id}`)
}
