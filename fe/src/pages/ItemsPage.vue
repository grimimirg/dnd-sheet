<template>
  <div class="items-page">
    <div class="collection-container" v-if="spellAbilitiesItems">
      <div class="collection-header">
        <h2>Items</h2>
        <button @click="toggleAddForm" class="add-btn icon-btn" title="Add Item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>

      <div v-if="showAddForm" class="add-form-card">
        <h3>New Item</h3>
        <div class="form-grid">
          <div class="form-field">
            <label class="form-label">Name *</label>
            <input v-model="newItem.name" class="form-input" placeholder="Healing Potion..." />
          </div>
          <div class="form-field">
            <label class="form-label">Description</label>
            <textarea v-model="newItem.description" class="form-textarea" rows="3" placeholder="A vial of red liquid that restores hit points..."></textarea>
          </div>
        </div>
        <div class="form-error" v-if="addError">{{ addError }}</div>
        <div class="form-actions">
          <button @click="submitAdd" class="save-btn icon-btn" title="Save Item"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></button>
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

      <div class="cards-grid" v-if="filteredItems.length > 0">
        <div
          v-for="item in filteredItems"
          :key="item.id"
          class="collection-card"
          :class="{ 'card-used': item.isUsed }"
        >
          <template v-if="editingId === item.id">
            <div class="card-edit-body">
              <div class="form-field">
                <label class="form-label">Name</label>
                <input v-model="editForm.name" class="form-input" />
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
              <span class="card-name">{{ item.name }}</span>
            </div>
            <div class="card-body">
              <p class="card-description">{{ item.description || '—' }}</p>
            </div>
            <div class="card-footer">
              <template v-if="!item.isUsed">
                <button @click="onUse(item.id)" class="use-btn card-action-btn">Use</button>
                <button @click="startEdit(item)" class="edit-card-btn card-action-btn">Edit</button>
                <button @click="onDelete(item.id)" class="delete-card-btn card-action-btn">Delete</button>
              </template>
              <span v-else class="used-label">Used</span>
            </div>
          </template>
        </div>
      </div>

      <div class="no-items" v-else-if="!showAddForm">
        <p v-if="filterDebounced">No items match "{{ filterDebounced }}".</p>
        <p v-else>No items yet. Click "Add Item" to add your first one.</p>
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
  name: 'ItemsPage',
  setup() {
    const store = useSpellAbilitiesItemsStore()
    const spellAbilitiesItems = computed(() => store.currentSpellAbilitiesItems)
    const items = computed(() => spellAbilitiesItems.value?.items || [])

    const filterText = ref('')
    const filterDebounced = ref('')
    let filterTimer = null
    watch(filterText, (val) => {
      clearTimeout(filterTimer)
      filterTimer = setTimeout(() => { filterDebounced.value = val }, 1000)
    })

    const filteredItems = computed(() => {
      const q = filterDebounced.value.trim().toLowerCase()
      if (!q) return items.value
      return items.value.filter(i =>
        (i.name || '').toLowerCase().includes(q) ||
        (i.description || '').toLowerCase().includes(q)
      )
    })

    const showAddForm = ref(false)
    const editingId = ref(null)
    const addError = ref('')
    const editError = ref('')

    const newItem = reactive({ name: '', description: '' })
    const editForm = reactive({ name: '', description: '' })

    const validateItem = (data) => {
      if (!data.name.trim()) return 'Item name is required.'
      if (!data.description.trim()) return 'Description is required.'
      return null
    }

    const toggleAddForm = () => {
      showAddForm.value = !showAddForm.value
      if (showAddForm.value) editingId.value = null
    }

    const cancelAdd = () => {
      showAddForm.value = false
      addError.value = ''
      Object.assign(newItem, { name: '', description: '' })
    }

    const submitAdd = async () => {
      const err = validateItem(newItem)
      if (err) { addError.value = err; return }
      addError.value = ''
      await store.createItem(spellAbilitiesItems.value.id, { ...newItem })
      cancelAdd()
    }

    const startEdit = (item) => {
      editingId.value = item.id
      showAddForm.value = false
      Object.assign(editForm, {
        name: item.name,
        description: item.description || ''
      })
    }

    const cancelEdit = () => { editingId.value = null; editError.value = '' }

    const submitEdit = async () => {
      const err = validateItem(editForm)
      if (err) { editError.value = err; return }
      editError.value = ''
      await store.updateItem(editingId.value, { ...editForm })
      editingId.value = null
    }

    const onUse = async (id) => { await store.useItem(id) }

    const onDelete = async (id) => { await store.deleteItem(id) }

    return {
      spellAbilitiesItems,
      items,
      filterText,
      filterDebounced,
      filteredItems,
      showAddForm,
      editingId,
      addError,
      editError,
      newItem,
      editForm,
      toggleAddForm,
      cancelAdd,
      submitAdd,
      startEdit,
      cancelEdit,
      submitEdit,
      onUse,
      onDelete
    }
  }
}
</script>
