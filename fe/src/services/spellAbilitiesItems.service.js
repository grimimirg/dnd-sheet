import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

export const spellAbilitiesItemsApi = {
  getAll: () => api.get('/character-spell-abilities-and-items'),
  getById: (id) => api.get(`/character-spell-abilities-and-items/${id}`),
  getByCharacterId: (characterId) => api.get(`/character-spell-abilities-and-items/character/${characterId}`),
  create: (data) => api.post('/character-spell-abilities-and-items', data),
  update: (id, data) => api.put(`/character-spell-abilities-and-items/${id}`, data),
  delete: (id) => api.delete(`/character-spell-abilities-and-items/${id}`),

  createSpell: (data) => api.post('/character-spell-abilities-and-items/spells', data),
  updateSpell: (id, data) => api.put(`/character-spell-abilities-and-items/spells/${id}`, data),
  deleteSpell: (id) => api.delete(`/character-spell-abilities-and-items/spells/${id}`),
  useSpell: (id) => api.patch(`/character-spell-abilities-and-items/spells/${id}/use`),
  restoreSpells: (characterSpellAbilitiesItemsId) => api.patch(`/character-spell-abilities-and-items/${characterSpellAbilitiesItemsId}/spells/restore`),

  createItem: (data) => api.post('/character-spell-abilities-and-items/items', data),
  updateItem: (id, data) => api.put(`/character-spell-abilities-and-items/items/${id}`, data),
  deleteItem: (id) => api.delete(`/character-spell-abilities-and-items/items/${id}`),
  useItem: (id) => api.patch(`/character-spell-abilities-and-items/items/${id}/use`)
}
