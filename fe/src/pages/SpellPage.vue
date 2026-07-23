<template>
  <div class="spell-page">
    <div class="collection-container" v-if="spellAbilitiesItems">
      <div class="collection-header">
        <h2>Spells</h2>
        <button @click="onRestore" class="rest-btn icon-btn" title="Long Rest – restore all spells">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
        <button @click="toggleAddForm" class="add-btn icon-btn" title="Add Spell">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>

      <div v-if="showAddForm" class="add-form-card">
        <h3>New Spell</h3>
        <div class="form-grid">
          <div class="form-row">
            <div class="form-field form-field-grow">
              <label class="form-label">Name *</label>
              <input v-model="newSpell.name" class="form-input" placeholder="Fireball..." />
            </div>
            <div class="form-field form-field-sm">
              <label class="form-label">Level</label>
              <input v-model.number="newSpell.level" type="number" class="form-input" min="0" max="9" />
            </div>
            <div class="form-field">
              <label class="form-label">Category</label>
              <select v-model="newSpell.category" class="form-input">
                <option value="">— None —</option>
                <option value="offense">Offense</option>
                <option value="defense">Defense</option>
                <option value="stealth">Stealth</option>
                <option value="utility">Utility</option>
              </select>
            </div>
            <div class="form-field">
              <label class="form-label">Damage</label>
              <input v-model="newSpell.damage" class="form-input" placeholder="2d6 fire..." />
            </div>
          </div>
          <div class="form-field">
            <label class="form-label">Description</label>
            <textarea v-model="newSpell.description" class="form-textarea" rows="3" placeholder="A bright streak flashes from your pointing finger..."></textarea>
          </div>
        </div>
        <div class="form-error" v-if="addError">{{ addError }}</div>
        <div class="form-actions">
          <button @click="submitAdd" class="save-btn icon-btn" title="Save Spell"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
          <button @click="cancelAdd" class="cancel-btn icon-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        </div>
      </div>

      <div class="filter-bar">
        <div class="filter-input-wrapper">
          <svg class="filter-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input
            v-model="filterText"
            class="filter-input"
            type="text"
            placeholder="Filter by name or description..."
          />
          <button v-if="filterText" @click="filterText = ''" class="filter-clear-btn" title="Clear filter">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>

      <div class="cards-grid" v-if="filteredSpells.length > 0">
        <div
          v-for="spell in filteredSpells"
          :key="spell.id"
          class="collection-card"
          :class="{ 'card-used': spell.isUsed }"
        >
          <template v-if="editingId === spell.id">
            <div class="card-edit-body">
              <div class="form-row">
                <div class="form-field form-field-grow">
                  <label class="form-label">Name</label>
                  <input v-model="editForm.name" class="form-input" />
                </div>
                <div class="form-field form-field-sm">
                  <label class="form-label">Level</label>
                  <input v-model.number="editForm.level" type="number" class="form-input" min="0" max="9" />
                </div>
                <div class="form-field">
                  <label class="form-label">Category</label>
                  <select v-model="editForm.category" class="form-input">
                    <option value="">— None —</option>
                    <option value="offense">Offense</option>
                    <option value="defense">Defense</option>
                    <option value="stealth">Stealth</option>
                    <option value="utility">Utility</option>
                  </select>
                </div>
                <div class="form-field">
                  <label class="form-label">Damage</label>
                  <input v-model="editForm.damage" class="form-input" />
                </div>
              </div>
              <div class="form-field">
                <label class="form-label">Description</label>
                <textarea v-model="editForm.description" class="form-textarea" rows="3"></textarea>
              </div>
            </div>
            <div class="form-error" v-if="editError">{{ editError }}</div>
            <div class="card-footer">
              <button @click="submitEdit" class="save-btn card-action-btn icon-btn" title="Save"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
              <button @click="cancelEdit" class="cancel-btn card-action-btn icon-btn" title="Cancel"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
            </div>
          </template>

          <template v-else>
            <div class="card-header">
              <span class="card-name">{{ spell.name }}</span>
              <div class="card-badges">
                <span class="badge badge-level">Lv. {{ spell.level }}</span>
                <span class="badge badge-category" v-if="spell.category">{{ spell.category }}</span>
              </div>
            </div>
            <div class="card-body">
              <p class="card-description">{{ spell.description || '—' }}</p>
              <div class="card-damage" v-if="spell.damage">
                <span class="damage-label">Damage</span>
                <span class="damage-value">{{ spell.damage }}</span>
              </div>
            </div>
            <div class="card-footer">
              <template v-if="!spell.isUsed">
                <button @click="onUse(spell.id)" class="use-btn card-action-btn">Use</button>
                <button @click="startEdit(spell)" class="edit-card-btn card-action-btn">Edit</button>
                <button @click="onDelete(spell.id)" class="delete-card-btn card-action-btn">Delete</button>
              </template>
              <span v-else class="used-label">Used</span>
            </div>
          </template>
        </div>
      </div>

      <div class="no-items" v-else-if="!showAddForm">
        <p v-if="filterDebounced">No spells match "{{ filterDebounced }}".</p>
        <p v-else>No spells yet. Click "Add Spell" to add your first one.</p>
      </div>
    </div>

    <div v-else class="no-items">
      <p>No data available. Please create a character first.</p>
    </div>
  </div>
</template>

<script>
import { computed, reactive, ref, watch } from 'vue'
import { useSpellAbilitiesItemsStore } from '../stores/spellAbilitiesItems.store'

export default {
  name: 'SpellPage',
  setup() {
    const store = useSpellAbilitiesItemsStore()
    const spellAbilitiesItems = computed(() => store.currentSpellAbilitiesItems)
    const spells = computed(() => spellAbilitiesItems.value?.spells || [])

    const filterText = ref('')
    const filterDebounced = ref('')
    let filterTimer = null
    watch(filterText, (val) => {
      clearTimeout(filterTimer)
      filterTimer = setTimeout(() => { filterDebounced.value = val }, 1000)
    })

    const filteredSpells = computed(() => {
      const q = filterDebounced.value.trim().toLowerCase()
      if (!q) return spells.value
      return spells.value.filter(s =>
        (s.name || '').toLowerCase().includes(q) ||
        (s.description || '').toLowerCase().includes(q)
      )
    })

    const showAddForm = ref(false)
    const editingId = ref(null)
    const addError = ref('')
    const editError = ref('')

    const newSpell = reactive({ name: '', level: 0, category: '', description: '', damage: '' })
    const editForm = reactive({ name: '', level: 0, category: '', description: '', damage: '' })

    const validateSpell = (data) => {
      if (!data.name.trim()) return 'Spell name is required.'
      if (data.level === '' || data.level === null || data.level === undefined) return 'Level is required.'
      if (!data.category) return 'Category is required.'
      if (!data.description.trim()) return 'Description is required.'
      if (!data.damage.trim()) return 'Damage is required.'
      return null
    }

    const toggleAddForm = () => {
      showAddForm.value = !showAddForm.value
      if (showAddForm.value) editingId.value = null
    }

    const cancelAdd = () => {
      showAddForm.value = false
      addError.value = ''
      Object.assign(newSpell, { name: '', level: 0, category: '', description: '', damage: '' })
    }

    const submitAdd = async () => {
      const err = validateSpell(newSpell)
      if (err) { addError.value = err; return }
      addError.value = ''
      await store.createSpell(spellAbilitiesItems.value.id, { ...newSpell })
      cancelAdd()
    }

    const startEdit = (spell) => {
      editingId.value = spell.id
      showAddForm.value = false
      Object.assign(editForm, {
        name: spell.name,
        level: spell.level,
        category: spell.category || '',
        description: spell.description || '',
        damage: spell.damage || ''
      })
    }

    const cancelEdit = () => { editingId.value = null; editError.value = '' }

    const submitEdit = async () => {
      const err = validateSpell(editForm)
      if (err) { editError.value = err; return }
      editError.value = ''
      await store.updateSpell(editingId.value, { ...editForm })
      editingId.value = null
    }

    const onRestore = async () => { await store.restoreSpells(spellAbilitiesItems.value.id) }

    const onUse = async (id) => { await store.useSpell(id) }

    const onDelete = async (id) => { await store.deleteSpell(id) }

    return {
      spellAbilitiesItems,
      spells,
      filterText,
      filterDebounced,
      filteredSpells,
      showAddForm,
      editingId,
      addError,
      editError,
      newSpell,
      editForm,
      toggleAddForm,
      cancelAdd,
      submitAdd,
      startEdit,
      cancelEdit,
      submitEdit,
      onRestore,
      onUse,
      onDelete
    }
  }
}
</script>
