import {defineStore} from 'pinia'
import {spellAbilitiesItemsApi} from '../services/spellAbilitiesItems.service'
import {useCharacterStore} from './character.store'

export const useSpellAbilitiesItemsStore = defineStore('spellAbilitiesItems', {
  state: () => ({
    spellAbilitiesItemsList: [],
    currentSpellAbilitiesItems: null,
    loading: false,
    error: null
  }),
  actions: {
    async fetchAll() {
      this.loading = true
      try {
        const response = await spellAbilitiesItemsApi.getAll()
        this.spellAbilitiesItemsList = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async fetchById(id) {
      this.loading = true
      try {
        const response = await spellAbilitiesItemsApi.getById(id)
        this.currentSpellAbilitiesItems = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async fetchByCharacterId(characterId) {
      this.loading = true
      this.currentSpellAbilitiesItems = null
      try {
        const response = await spellAbilitiesItemsApi.getByCharacterId(characterId)
        this.currentSpellAbilitiesItems = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async create(data) {
      this.loading = true
      try {
        const response = await spellAbilitiesItemsApi.create(data)
        this.spellAbilitiesItemsList.push(response.data)
        this.currentSpellAbilitiesItems = response.data
        return response.data
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    async update(id, data) {
      this.loading = true
      try {
        const characterStore = useCharacterStore()
        const updateData = {
          fkCharacterId: characterStore.currentCharacter?.id,
          ...data
        }
        const response = await spellAbilitiesItemsApi.update(id, updateData)
        const index = this.spellAbilitiesItemsList.findIndex(s => s.id === id)
        if (index !== -1) {
          this.spellAbilitiesItemsList[index] = response.data
        }
        if (this.currentSpellAbilitiesItems?.id === id) {
          this.currentSpellAbilitiesItems = response.data
        }
        return response.data
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    async delete(id) {
      this.loading = true
      try {
        await spellAbilitiesItemsApi.delete(id)
        this.spellAbilitiesItemsList = this.spellAbilitiesItemsList.filter(s => s.id !== id)
        if (this.currentSpellAbilitiesItems?.id === id) {
          this.currentSpellAbilitiesItems = null
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    setCurrentSpellAbilitiesItems(data) {
      this.currentSpellAbilitiesItems = data
    },

    async createSpell(characterSpellAbilitiesItemsId, data) {
      try {
        const response = await spellAbilitiesItemsApi.createSpell({ characterSpellAbilitiesItemsId, ...data })
        if (this.currentSpellAbilitiesItems) {
          this.currentSpellAbilitiesItems.spells.push(response.data)
        }
        return response.data
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async updateSpell(spellId, data) {
      try {
        const response = await spellAbilitiesItemsApi.updateSpell(spellId, data)
        if (this.currentSpellAbilitiesItems) {
          const idx = this.currentSpellAbilitiesItems.spells.findIndex(s => s.id === spellId)
          if (idx !== -1) this.currentSpellAbilitiesItems.spells[idx] = response.data
        }
        return response.data
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async deleteSpell(spellId) {
      try {
        await spellAbilitiesItemsApi.deleteSpell(spellId)
        if (this.currentSpellAbilitiesItems) {
          this.currentSpellAbilitiesItems.spells = this.currentSpellAbilitiesItems.spells.filter(s => s.id !== spellId)
        }
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async useSpell(spellId) {
      try {
        const response = await spellAbilitiesItemsApi.useSpell(spellId)
        if (this.currentSpellAbilitiesItems) {
          const idx = this.currentSpellAbilitiesItems.spells.findIndex(s => s.id === spellId)
          if (idx !== -1) this.currentSpellAbilitiesItems.spells[idx] = response.data
        }
        return response.data
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async restoreSpells(characterSpellAbilitiesItemsId) {
      try {
        const response = await spellAbilitiesItemsApi.restoreSpells(characterSpellAbilitiesItemsId)
        if (this.currentSpellAbilitiesItems) {
          this.currentSpellAbilitiesItems.spells = response.data
        }
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async createItem(characterSpellAbilitiesItemsId, data) {
      try {
        const response = await spellAbilitiesItemsApi.createItem({ characterSpellAbilitiesItemsId, ...data })
        if (this.currentSpellAbilitiesItems) {
          this.currentSpellAbilitiesItems.items.push(response.data)
        }
        return response.data
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async updateItem(itemId, data) {
      try {
        const response = await spellAbilitiesItemsApi.updateItem(itemId, data)
        if (this.currentSpellAbilitiesItems) {
          const idx = this.currentSpellAbilitiesItems.items.findIndex(i => i.id === itemId)
          if (idx !== -1) this.currentSpellAbilitiesItems.items[idx] = response.data
        }
        return response.data
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async deleteItem(itemId) {
      try {
        await spellAbilitiesItemsApi.deleteItem(itemId)
        if (this.currentSpellAbilitiesItems) {
          this.currentSpellAbilitiesItems.items = this.currentSpellAbilitiesItems.items.filter(i => i.id !== itemId)
        }
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async useItem(itemId) {
      try {
        const response = await spellAbilitiesItemsApi.useItem(itemId)
        if (this.currentSpellAbilitiesItems) {
          const idx = this.currentSpellAbilitiesItems.items.findIndex(i => i.id === itemId)
          if (idx !== -1) this.currentSpellAbilitiesItems.items[idx] = response.data
        }
        return response.data
      } catch (error) {
        this.error = error.message
        throw error
      }
    }
  }
})
