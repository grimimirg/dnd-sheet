<template>
  <div class="character-stats-page">
    <div v-if="errorMessage" class="error-overlay" @click.self="errorMessage = null">
      <div class="error-popup">
        <p>{{ errorMessage }}</p>
        <button @click="errorMessage = null" class="save-btn">OK</button>
      </div>
    </div>
    <div class="stats-container" v-if="stats">
      <div class="stats-top-row">
        <div class="stats-box attributes-box">
          <div class="section-header">
            <h3>Attributes</h3>
            <div class="edit-buttons">
              <button v-if="!isEditing.attributes" @click="startEdit('attributes')" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
              <template v-else>
                <button @click="save('attributes')" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
                <button @click="cancel('attributes')" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
              </template>
            </div>
          </div>
          <div v-if="!isEditing.attributes" class="attributes-grid">
            <div class="attribute-item" v-for="(value, key) in stats.attributes" :key="key">
              <span class="attribute-label">{{ formatLabel(key) }}:</span>
              <span class="attribute-value">{{ value }}</span>
              <span class="attribute-bonus">{{ calcBonus(value) }}</span>
            </div>
          </div>
          <div v-if="isEditing.attributes" class="attributes-grid edit-mode">
            <div class="attribute-item" v-for="(value, key) in stats.attributes" :key="key">
              <span class="attribute-label">{{ formatLabel(key) }}:</span>
              <input v-model="editData.attributes[key]" class="edit-input-small" />
              <span class="attribute-bonus">{{ calcBonus(editData.attributes[key]) }}</span>
            </div>
          </div>
        </div>
        
        <div class="stats-box abilities-box">
          <div class="section-header">
            <h3>Abilities</h3>
            <div class="edit-buttons">
              <button v-if="!isEditing.abilities" @click="startEdit('abilities')" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
              <template v-else>
                <button @click="save('abilities')" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
                <button @click="cancel('abilities')" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
              </template>
            </div>
          </div>
          <div v-if="!isEditing.abilities" class="abilities-grid">
            <div class="ability-item" v-for="(value, key) in stats.abilities" :key="key">
              <span class="ability-label">{{ formatLabel(key) }}:</span>
              <span class="ability-value">{{ value }}</span>
            </div>
          </div>
          <div v-if="isEditing.abilities" class="abilities-grid edit-mode">
            <div class="ability-item" v-for="(value, key) in stats.abilities" :key="key">
              <span class="ability-label">{{ formatLabel(key) }}:</span>
              <input v-model="editData.abilities[key]" class="edit-input-small" />
            </div>
          </div>
        </div>
      </div>
      
      <div class="stats-bottom-row">
        <div class="stats-box bonuses-box">
          <div class="section-header">
            <h3>Bonuses</h3>
            <div class="edit-buttons">
              <button v-if="!isEditing.bonusses" @click="startEdit('bonusses')" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
              <template v-else>
                <button @click="save('bonusses')" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
                <button @click="cancel('bonusses')" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
              </template>
            </div>
          </div>
          <div v-if="!isEditing.bonusses" class="text-display">{{ stats.bonusses || 'No bonuses' }}</div>
          <textarea v-if="isEditing.bonusses" v-model="editData.bonusses" class="edit-textarea" :ref="el => { if (el) inputRefs.bonusses = el }"></textarea>
        </div>
        
        <div class="stats-box debuffs-box">
          <div class="section-header">
            <h3>Debuffs</h3>
            <div class="edit-buttons">
              <button v-if="!isEditing.debuffs" @click="startEdit('debuffs')" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
              <template v-else>
                <button @click="save('debuffs')" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
                <button @click="cancel('debuffs')" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
              </template>
            </div>
          </div>
          <div v-if="!isEditing.debuffs" class="text-display">{{ stats.debuffs || 'No debuffs' }}</div>
          <textarea v-if="isEditing.debuffs" v-model="editData.debuffs" class="edit-textarea" :ref="el => { if (el) inputRefs.debuffs = el }"></textarea>
        </div>
        
        <div class="stats-box special-abilities-box">
          <div class="section-header">
            <h3>Special Abilities</h3>
            <div class="edit-buttons">
              <button v-if="!isEditing.specialAbilities" @click="startEdit('specialAbilities')" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
              <template v-else>
                <button @click="save('specialAbilities')" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
                <button @click="cancel('specialAbilities')" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
              </template>
            </div>
          </div>
          <div v-if="!isEditing.specialAbilities" class="text-display">{{ spellAbilitiesItems?.specialAbilities || 'No special abilities' }}</div>
          <textarea v-if="isEditing.specialAbilities" v-model="editData.specialAbilities" class="edit-textarea" :ref="el => { if (el) inputRefs.specialAbilities = el }"></textarea>
        </div>

        <div class="stats-box notes-box">
          <div class="section-header">
            <h3>Notes</h3>
            <div class="edit-buttons">
              <button v-if="!isEditing.notes" @click="startEdit('notes')" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
              <template v-else>
                <button @click="save('notes')" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
                <button @click="cancel('notes')" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
              </template>
            </div>
          </div>
          <div v-if="!isEditing.notes" class="text-display">{{ stats.notes || 'No notes' }}</div>
          <textarea v-if="isEditing.notes" v-model="editData.notes" class="edit-textarea" :ref="el => { if (el) inputRefs.notes = el }"></textarea>
        </div>
      </div>
    </div>
    
    <div v-else class="no-stats">
      <p>No stats available. Please create a character first.</p>
    </div>
  </div>
</template>

<script>
import {computed, nextTick, reactive, ref} from 'vue'
import {useCharacterStatsStore} from '../stores/characterStats.store'
import {useCharacterStore} from '../stores/character.store'
import {useSpellAbilitiesItemsStore} from '../stores/spellAbilitiesItems.store'

export default {
  name: 'CharacterStatsPage',
  setup() {
    const statsStore = useCharacterStatsStore()
    const characterStore = useCharacterStore()
    const spellAbilitiesItemsStore = useSpellAbilitiesItemsStore()
    const stats = computed(() => statsStore.currentStats)
    const spellAbilitiesItems = computed(() => spellAbilitiesItemsStore.currentSpellAbilitiesItems)

    const isEditing = reactive({
      attributes: false,
      abilities: false,
      bonusses: false,
      debuffs: false,
      specialAbilities: false,
      notes: false,
    })

    const editData = ref({
      attributes: {},
      abilities: {},
      bonusses: '',
      debuffs: '',
      specialAbilities: '',
      notes: ''
    })

    const originalData = ref({
      attributes: {},
      abilities: {},
      bonusses: '',
      debuffs: '',
      specialAbilities: '',
      notes: ''
    })

    const inputRefs = reactive({})
    const errorMessage = ref(null)

    const calcBonus = (value) => {
      const n = parseInt(value)
      if (isNaN(n)) return '—'
      const bonus = Math.floor((n - 10) / 2)
      return bonus >= 0 ? `+${bonus}` : `${bonus}`
    }

    const validateNumeric = (section) => {
      const values = Object.entries(editData.value[section])
      const invalid = values.filter(([, v]) => !/^-?\d+$/.test(String(v).trim()))
      if (invalid.length > 0) {
        const labels = invalid.map(([k]) => formatLabel(k)).join(', ')
        errorMessage.value = `I seguenti campi devono contenere solo valori interi: ${labels}`
        return false
      }
      return true
    }

    const formatLabel = (key) => {
      return key
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase())
        .trim()
    }

    const startEdit = (section) => {
      if (section === 'specialAbilities') {
        const value = spellAbilitiesItems.value?.specialAbilities || ''
        editData.value[section] = value
        originalData.value[section] = value
        isEditing[section] = true
        nextTick(() => {
          if (inputRefs[section]) inputRefs[section].focus()
        })
        return
      }
      const value = stats.value[section]
      if (section === 'attributes' || section === 'abilities') {
        editData.value[section] = { ...value }
        originalData.value[section] = { ...value }
      } else {
        editData.value[section] = value || ''
        originalData.value[section] = value || ''
        nextTick(() => {
          if (inputRefs[section]) inputRefs[section].focus()
        })
      }
      isEditing[section] = true
    }

    const save = async (section) => {
      if (section === 'specialAbilities') {
        try {
          await spellAbilitiesItemsStore.update(spellAbilitiesItems.value.id, { specialAbilities: editData.value[section] })
          isEditing[section] = false
        } catch (error) {
          console.error('Error saving specialAbilities:', error)
        }
        return
      }
      if ((section === 'attributes' || section === 'abilities') && !validateNumeric(section)) {
        return
      }
      try {
        await statsStore.update(stats.value.id, { [section]: editData.value[section] })
        isEditing[section] = false
      } catch (error) {
        console.error(`Error saving ${section}:`, error)
      }
    }

    const cancel = (section) => {
      editData.value[section] = originalData.value[section]
      isEditing[section] = false
    }

    return {
      stats,
      spellAbilitiesItems,
      isEditing,
      editData,
      inputRefs,
      errorMessage,
      calcBonus,
      formatLabel,
      startEdit,
      save,
      cancel,
    }
  }
}
</script>
