import { defineStore } from 'pinia'
import { characterNotesApi } from '../services/characterNotes.service'
import { useCharacterStore } from './character.store'

export const useCharacterNotesStore = defineStore('characterNotes', {
  state: () => ({
    notesList: [],
    currentNotes: null,
    loading: false,
    error: null
  }),
  actions: {
    async fetchAll() {
      this.loading = true
      try {
        const response = await characterNotesApi.getAll()
        this.notesList = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async fetchById(id) {
      this.loading = true
      try {
        const response = await characterNotesApi.getById(id)
        this.currentNotes = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async fetchByCharacterId(characterId) {
      this.loading = true
      try {
        const response = await characterNotesApi.getByCharacterId(characterId)
        this.currentNotes = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async create(data) {
      this.loading = true
      try {
        const response = await characterNotesApi.create(data)
        this.notesList.push(response.data)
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
        const response = await characterNotesApi.update(id, updateData)
        const index = this.notesList.findIndex(n => n.id === id)
        if (index !== -1) {
          this.notesList[index] = response.data
        }
        if (this.currentNotes?.id === id) {
          this.currentNotes = response.data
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
        await characterNotesApi.delete(id)
        this.notesList = this.notesList.filter(n => n.id !== id)
        if (this.currentNotes?.id === id) {
          this.currentNotes = null
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    setCurrentNotes(notes) {
      this.currentNotes = notes
    }
  }
})
