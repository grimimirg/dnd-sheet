import { defineStore } from 'pinia'
import { characterStatsApi } from '../services/characterStats.service'
import { useCharacterStore } from './character.store'

export const useCharacterStatsStore = defineStore('characterStats', {
  state: () => ({
    statsList: [],
    currentStats: null,
    loading: false,
    error: null
  }),
  actions: {
    async fetchAll() {
      this.loading = true
      try {
        const response = await characterStatsApi.getAll()
        this.statsList = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async fetchById(id) {
      this.loading = true
      try {
        const response = await characterStatsApi.getById(id)
        this.currentStats = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async fetchByCharacterId(characterId) {
      this.loading = true
      try {
        const response = await characterStatsApi.getByCharacterId(characterId)
        this.currentStats = response.data
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },
    async create(data) {
      this.loading = true
      try {
        const response = await characterStatsApi.create(data)
        this.statsList.push(response.data)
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
        const response = await characterStatsApi.update(id, updateData)
        const index = this.statsList.findIndex(s => s.id === id)
        if (index !== -1) {
          this.statsList[index] = response.data
        }
        if (this.currentStats?.id === id) {
          this.currentStats = response.data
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
        await characterStatsApi.delete(id)
        this.statsList = this.statsList.filter(s => s.id !== id)
        if (this.currentStats?.id === id) {
          this.currentStats = null
        }
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    setCurrentStats(stats) {
      this.currentStats = stats
    }
  }
})
