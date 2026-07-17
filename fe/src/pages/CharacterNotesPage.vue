<template>
  <div class="character-notes-page">
    <div class="notes-container" v-if="notes">
      <div class="notes-section">
        <h3>Campaign Notes</h3>
        <div v-if="!isEditingNotes" class="text-display">{{ notes.notes || 'No notes' }}</div>
        <textarea v-else v-model="editData.notes" class="edit-textarea-large" ref="notesInput"></textarea>
        <div class="edit-buttons">
          <button v-if="!isEditingNotes" @click="startEditNotes" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
          <template v-else>
            <button @click="saveNotes" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
            <button @click="cancelEditNotes" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
          </template>
        </div>
      </div>
    </div>

    <div v-else class="no-notes">
      <p>No notes available. Please create a character first.</p>
    </div>
  </div>
</template>

<script>
import { ref, computed, nextTick } from 'vue'
import { useCharacterNotesStore } from '../stores/characterNotes.store'
import { useCharacterStore } from '../stores/character.store'

export default {
  name: 'CharacterNotesPage',
  setup() {
    const characterNotesStore = useCharacterNotesStore()
    const characterStore = useCharacterStore()
    const notes = computed(() => characterNotesStore.currentNotes)

    const isEditingNotes = ref(false)

    const editData = ref({
      notes: ''
    })

    const originalData = ref({
      notes: ''
    })

    const notesInput = ref(null)


    const startEditNotes = () => {
      isEditingNotes.value = true
      editData.value.notes = notes.value.notes || ''
      originalData.value.notes = notes.value.notes || ''
      nextTick(() => {
        if (notesInput.value) {
          notesInput.value.focus()
        }
      })
    }

    const saveNotes = async () => {
      try {
        await characterNotesStore.update(notes.value.id, {
          notes: editData.value.notes
        })
        notes.value = characterNotesStore.currentNotes
        isEditingNotes.value = false
      } catch (error) {
        console.error('Error saving notes:', error)
      }
    }

    const cancelEditNotes = () => {
      editData.value.notes = originalData.value.notes
      isEditingNotes.value = false
    }


    return {
      notes,
      isEditingNotes,
      editData,
      notesInput,
      startEditNotes,
      saveNotes,
      cancelEditNotes
    }
  }
}
</script>
