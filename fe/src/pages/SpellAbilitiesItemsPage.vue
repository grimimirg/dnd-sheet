<template>
  <div class="spell-abilities-items-page">
    <div class="spai-container" v-if="spellAbilitiesItems">
      <div class="spai-section spells-section">
        <h3>Spells</h3>
        <div class="spells-list">
          <div v-for="(spell, index) in spellAbilitiesItems.spells" :key="index" class="spell-item">
            <div class="spell-header">
              <span class="spell-name">{{ spell.name }}</span>
              <span class="spell-level">Level {{ spell.level }}</span>
              <span class="spell-category">{{ spell.category }}</span>
            </div>
            <div class="spell-description">{{ spell.description }}</div>
          </div>
        </div>
      </div>

      <div class="spai-section items-section">
        <h3>Items</h3>
        <div class="items-list">
          <div v-for="(item, index) in spellAbilitiesItems.items" :key="index" class="item-item">
            <div class="item-name">{{ item.name }}</div>
            <div class="item-description">{{ item.description }}</div>
          </div>
        </div>
      </div>

      <div class="spai-section notes-section">
        <h3>Notes</h3>
        <div v-if="!isEditing.notes" class="text-display">{{ spellAbilitiesItems.notes || 'No notes' }}</div>
        <textarea v-if="isEditing.notes" v-model="editData.notes" class="edit-textarea" :ref="el => { if (el) inputRefs.notes = el }"></textarea>
        


        <div class="edit-buttons">
          <button v-if="!isEditing.notes" @click="startEdit('notes')" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
          <template v-else>
            <button @click="save('notes')" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
            <button @click="cancel('notes')" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
          </template>
        </div>



      </div>
    </div>

    <div v-else class="no-spai">
      <p>No spell abilities and items available. Please create a character first.</p>
    </div>
  </div>
</template>

<script>
import {computed, nextTick, reactive, ref} from 'vue'
import {useSpellAbilitiesItemsStore} from '../stores/spellAbilitiesItems.store'
import {useCharacterStore} from '../stores/character.store'

export default {
  name: 'SpellAbilitiesItemsPage',
  setup() {
    const spellAbilitiesItemsStore = useSpellAbilitiesItemsStore()
    const characterStore = useCharacterStore()
    const spellAbilitiesItems = computed(() => spellAbilitiesItemsStore.currentSpellAbilitiesItems)

    const isEditing = reactive({
      notes: false,
    })

    const editData = ref({
      notes: ''
    })

    const originalData = ref({
      notes: ''
    })

    const inputRefs = reactive({})

    const startEdit = (section) => {
      editData.value[section] = spellAbilitiesItems.value[section] || ''
      originalData.value[section] = spellAbilitiesItems.value[section] || ''
      isEditing[section] = true
      nextTick(() => {
        if (inputRefs[section]) inputRefs[section].focus()
      })
    }

    const save = async (section) => {
      try {
        await spellAbilitiesItemsStore.update(spellAbilitiesItems.value.id, { [section]: editData.value[section] })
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
      spellAbilitiesItems,
      isEditing,
      editData,
      inputRefs,
      startEdit,
      save,
      cancel,
    }
  }
}
</script>
