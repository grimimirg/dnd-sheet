<template>
  <div class="character-page">
    <div class="character-container" v-if="character">
      <div class="character-image-section">
        <div class="image-wrapper" @mouseenter="showImageEdit = true" @mouseleave="showImageEdit = false">
          <img v-if="character.image" :src="character.image" alt="Character Image" class="character-image" />
          <div v-else class="no-image">No Image</div>
          <div class="image-edit-overlay" v-show="showImageEdit || isEditingImage">
            <input type="file" ref="fileInput" @change="handleImageUpload" accept="image/*" class="hidden" />
            <button @click="triggerFileInput" class="edit-btn" title="Change Image"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></button>
          </div>
        </div>
      </div>
      
      <div class="character-content">
        <div class="character-name-section" @mouseenter="showNameEdit = true" @mouseleave="showNameEdit = false">
          <h2 v-if="!isEditing.characterName">{{ character.characterName }}</h2>
          <input v-if="isEditing.characterName" v-model="editData.characterName" class="edit-input" :ref="el => { if (el) inputRefs.characterName = el }" />

          <div class="edit-buttons">
            <button v-if="!isEditing.characterName" @click="startEdit('characterName')" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
            <template v-else>
              <button @click="save('characterName')" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
              <button @click="cancel('characterName')" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
            </template>
          </div>

        </div>

        <div class="character-description-section" @mouseenter="showDescEdit = true" @mouseleave="showDescEdit = false">
          <div v-if="!isEditing.description" class="description-display" v-html="character.description"></div>
          <RichTextEditor v-if="isEditing.description" v-model="editData.description" />

          <div class="edit-buttons">
            <button v-if="!isEditing.description" @click="startEdit('description')" class="edit-btn" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
            <template v-else>
              <button @click="save('description')" class="save-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
              <button @click="cancel('description')" class="cancel-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
            </template>
          </div>

        </div>
      </div>
    </div>
    
    <div v-else class="no-character">
      <p>No character selected. Please select or create a character.</p>
    </div>
  </div>
</template>

<script>
import {computed, nextTick, reactive, ref} from 'vue'
import {useCharacterStore} from '../stores/character.store'
import RichTextEditor from '../components/RichTextEditor.vue'

export default {
  name: 'CharacterPage',
  components: {
    RichTextEditor
  },
  setup() {
    const characterStore = useCharacterStore()
    const character = computed(() => characterStore.currentCharacter)

    const isEditingImage = ref(false)
    const showNameEdit = ref(false)
    const showDescEdit = ref(false)
    const showImageEdit = ref(false)

    const isEditing = reactive({
      characterName: false,
      description: false,
    })

    const editData = ref({
      characterName: '',
      description: '',
      image: ''
    })

    const originalData = ref({
      characterName: '',
      description: '',
      image: ''
    })

    const inputRefs = reactive({})
    const fileInput = ref(null)

    const startEdit = (section) => {
      editData.value[section] = character.value[section] || ''
      originalData.value[section] = character.value[section] || ''
      isEditing[section] = true
      nextTick(() => {
        if (inputRefs[section]) inputRefs[section].focus()
      })
    }

    const save = async (section) => {
      try {
        await characterStore.update(character.value.id, { [section]: editData.value[section] })
        isEditing[section] = false
      } catch (error) {
        console.error(`Error saving ${section}:`, error)
      }
    }

    const cancel = (section) => {
      editData.value[section] = originalData.value[section]
      isEditing[section] = false
    }

    const triggerFileInput = () => {
      fileInput.value.click()
    }

    const handleImageUpload = (event) => {
      const file = event.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = async (e) => {
          editData.value.image = e.target.result
          originalData.value.image = character.value.image
          try {
            await characterStore.update(character.value.id, { image: editData.value.image })
          } catch (error) {
            console.error('Error saving image:', error)
          }
        }
        reader.readAsDataURL(file)
      }
    }

    return {
      character,
      isEditing,
      isEditingImage,
      showNameEdit,
      showDescEdit,
      showImageEdit,
      editData,
      inputRefs,
      fileInput,
      startEdit,
      save,
      cancel,
      triggerFileInput,
      handleImageUpload
    }
  }
}
</script>
