import { defineStore } from 'pinia'
import { characterApi } from '../services/character.service'

export const useCharacterStore = defineStore('character', {
  state: () => ({
    characters: [],
    currentCharacter: null,
    loading: false,
    error: null
  }),
  actions: {
    async fetchAll() {
      this.loading = true
      try {
        const response = await characterApi.getAll()
        this.characters = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async fetchById(id) {
      this.loading = true
      try {
        const response = await characterApi.getById(id)
        this.currentCharacter = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async create(data) {
      this.loading = true
      try {
        const response = await characterApi.create(data)
        this.characters.push(response.data)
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
        const response = await characterApi.update(id, data)
        const index = this.characters.findIndex(c => c.id === id)
        if (index !== -1) {
          this.characters[index] = response.data
        }
        if (this.currentCharacter?.id === id) {
          this.currentCharacter = response.data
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
        await characterApi.delete(id)
        this.characters = this.characters.filter(c => c.id !== id)
        if (this.currentCharacter?.id === id) {
          this.currentCharacter = null
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    setCurrentCharacter(character) {
      this.currentCharacter = character
    }
  }
})
