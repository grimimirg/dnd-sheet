<template>
  <div id="app">
    <CharacterTabBar 
      @character-selected="onCharacterSelected"
      @character-created="onCharacterCreated"
    />
    <nav class="navbar" v-if="hasSelectedCharacter">
      <div class="nav-container">
        <div class="nav-links">
          <router-link to="/character" class="nav-link" active-class="nav-link-active" title="Character">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </router-link>
          <router-link to="/character-stats" class="nav-link" active-class="nav-link-active" title="Stats">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          </router-link>
          <router-link to="/spells" class="nav-link" active-class="nav-link-active" title="Spells">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="M15 9h0"/><path d="M17.8 6.2 19 5"/><path d="m3 21 9-9"/><path d="M12.2 6.2 11 5"/></svg>
          </router-link>
          <router-link to="/items" class="nav-link" active-class="nav-link-active" title="Items">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
          </router-link>
          <router-link to="/character-notes" class="nav-link" active-class="nav-link-active" title="Notes">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          </router-link>
        </div>
      </div>
    </nav>
    <main class="main-content" v-if="hasSelectedCharacter">
      <router-view />
    </main>
    <div v-else class="no-character-message">
      <h2>No Character Selected</h2>
      <p>Click the + button above to create your first character</p>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import CharacterTabBar from './components/CharacterTabBar.vue'
import { useCharacterStore } from './stores/character.store'
import { useCharacterNotesStore } from './stores/characterNotes.store'
import { useCharacterStatsStore } from './stores/characterStats.store'
import { useSpellAbilitiesItemsStore } from './stores/spellAbilitiesItems.store'

export default {
  name: 'App',
  components: {
    CharacterTabBar
  },
  setup() {
    const characterStore = useCharacterStore()
    const characterNotesStore = useCharacterNotesStore()
    const characterStatsStore = useCharacterStatsStore()
    const spellAbilitiesItemsStore = useSpellAbilitiesItemsStore()
    
    const hasSelectedCharacter = ref(false)

    const onCharacterSelected = async (characterId) => {
      hasSelectedCharacter.value = !!characterId
      if (characterId) {
        await loadCharacterData(characterId)
      }
    }

    const onCharacterCreated = async (character) => {
      hasSelectedCharacter.value = true
      await loadCharacterData(character.id)
    }

    const loadCharacterData = async (characterId) => {
      try {
        await Promise.all([
          characterStore.fetchById(characterId),
          characterNotesStore.fetchByCharacterId(characterId),
          characterStatsStore.fetchByCharacterId(characterId),
          spellAbilitiesItemsStore.fetchByCharacterId(characterId)
        ])
        
        // Create related data if it doesn't exist
        if (!characterStatsStore.currentStats) {
          await characterStatsStore.create({
            fkCharacterId: characterId
          })
        }
        if (!spellAbilitiesItemsStore.currentSpellAbilitiesItems) {
          await spellAbilitiesItemsStore.create({
            fkCharacterId: characterId
          })
        }
        if (!characterNotesStore.currentNotes) {
          await characterNotesStore.create({
            fkCharacterId: characterId,
            notes: ''
          })
        }
      } catch (error) {
        console.error('Error loading character data:', error)
      }
    }

    return {
      hasSelectedCharacter,
      onCharacterSelected,
      onCharacterCreated
    }
  }
}
</script>
