<template>
  <div class="character-tab-bar">
    <div class="tabs-container">
      <div 
        v-for="character in characters" 
        :key="character.id"
        class="tab"
        :class="{ 'active': selectedCharacterId === character.id }"
        @click="selectCharacter(character.id)"
      >
        <span class="tab-name">{{ character.characterName || 'Untitled' }}</span>
        <button 
          class="tab-close" 
          @click.stop="deleteCharacter(character.id)"
        >
          ×
        </button>
      </div>
      <button class="tab-add" @click="createNewCharacter" :title="characters.length === 0 ? 'Create your first character' : 'Add new character'">
        +
      </button>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useCharacterStore } from '../stores/character.store'

export default {
  name: 'CharacterTabBar',
  emits: ['character-selected', 'character-created'],
  setup(props, { emit }) {
    const characterStore = useCharacterStore()
    const characters = computed(() => characterStore.characters)
    const selectedCharacterId = ref(null)

    const loadCharacters = async () => {
      await characterStore.fetchAll()
      
      if (characters.value.length > 0 && !selectedCharacterId.value) {
        selectedCharacterId.value = characters.value[0].id
        characterStore.setCurrentCharacter(characters.value[0])
        emit('character-selected', selectedCharacterId.value)
      }
    }

    const selectCharacter = (id) => {
      selectedCharacterId.value = id
      characterStore.setCurrentCharacter(characters.value.find(c => c.id === id))
      emit('character-selected', id)
    }

    const createNewCharacter = async () => {
      try {
        const newCharacter = await characterStore.create({
          characterName: `Character ${characters.value.length + 1}`,
          description: ''
        })
        selectedCharacterId.value = newCharacter.id
        characterStore.setCurrentCharacter(newCharacter)
        emit('character-created', newCharacter)
        emit('character-selected', newCharacter.id)
      } catch (error) {
        console.error('Error creating character:', error)
      }
    }

    const deleteCharacter = async (id) => {
      try {
        await characterStore.delete(id)
        
        if (selectedCharacterId.value === id) {
          if (characters.value.length > 0) {
            selectedCharacterId.value = characters.value[0].id
            characterStore.setCurrentCharacter(characters.value[0])
            emit('character-selected', selectedCharacterId.value)
          } else {
            selectedCharacterId.value = null
            characterStore.setCurrentCharacter(null)
            emit('character-selected', null)
          }
        }
      } catch (error) {
        console.error('Error deleting character:', error)
      }
    }

    onMounted(() => {
      loadCharacters()
    })

    return {
      characters,
      selectedCharacterId,
      selectCharacter,
      createNewCharacter,
      deleteCharacter
    }
  }
}
</script>
