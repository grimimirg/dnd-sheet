const characterSpellAbilitiesItemsCrud = require('../crud/characterSpellAbilitiesItems.crud');
const { VALID_SPELL_CATEGORIES } = require('../constants');

const characterSpellAbilitiesItemsService = {
  /**
   * Get all character spell abilities and items
   * @returns {Promise<Array>} Array of all character spell abilities and items
   */
  getAllCharacterSpellAbilitiesItems: async () => {
    return await characterSpellAbilitiesItemsCrud.findAll();
  },

  /**
   * Get character spell abilities and items by ID
   * @param {number} id - The character spell abilities and items ID
   * @returns {Promise<Object>} The formatted character spell abilities and items object
   * @throws {Error} If character spell abilities and items not found
   */
  getCharacterSpellAbilitiesItemsById: async (id) => {
    const data = await characterSpellAbilitiesItemsCrud.findById(id);
    if (!data) {
      throw new Error('Character spell abilities and items not found');
    }
    return await characterSpellAbilitiesItemsService.formatResponse(data);
  },

  /**
   * Get character spell abilities and items by character ID
   * @param {number} characterId - The character ID
   * @returns {Promise<Object>} The formatted character spell abilities and items object
   * @throws {Error} If character spell abilities and items not found
   */
  getCharacterSpellAbilitiesItemsByCharacterId: async (characterId) => {
    const data = await characterSpellAbilitiesItemsCrud.findByCharacterId(characterId);
    if (!data) {
      throw new Error('Character spell abilities and items not found');
    }
    return await characterSpellAbilitiesItemsService.formatResponse(data);
  },

  /**
   * Validate spell category
   * @param {string} category - The spell category to validate
   * @throws {Error} If category is invalid
   */
  validateSpellCategory: (category) => {
    if (category && !VALID_SPELL_CATEGORIES.includes(category)) {
      throw new Error(`Invalid spell category '${category}'. Valid categories are: ${VALID_SPELL_CATEGORIES.join(', ')}`);
    }
  },

  /**
   * Create new character spell abilities and items
   * @param {Object} data - The character spell abilities and items data
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {string} [data.specialAbilities] - Special abilities text
   * @param {Array} [data.spells] - Array of spells
   * @param {Array} [data.items] - Array of items
   * @param {string} [data.notes] - Notes text
   * @returns {Promise<Object>} The formatted character spell abilities and items object
   */
  createCharacterSpellAbilitiesItems: async (data) => {
    const { spells, items, ...parentData } = data;
    
    const result = await characterSpellAbilitiesItemsCrud.create(parentData);

    // Insert spells with validation
    if (spells && Array.isArray(spells)) {
      for (const spell of spells) {
        characterSpellAbilitiesItemsService.validateSpellCategory(spell.category);
        await characterSpellAbilitiesItemsCrud.createSpell(result.id, spell);
      }
    }

    // Insert items
    if (items && Array.isArray(items)) {
      for (const item of items) {
        await characterSpellAbilitiesItemsCrud.createItem(result.id, item);
      }
    }

    return await characterSpellAbilitiesItemsService.formatResponse(result);
  },

  /**
   * Update existing character spell abilities and items
   * @param {number} id - The character spell abilities and items ID
   * @param {Object} data - The character spell abilities and items data to update
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {string} [data.specialAbilities] - Special abilities text
   * @param {Array} [data.spells] - Array of spells
   * @param {Array} [data.items] - Array of items
   * @param {string} [data.notes] - Notes text
   * @returns {Promise<Object>} The formatted character spell abilities and items object
   * @throws {Error} If character spell abilities and items not found
   */
  updateCharacterSpellAbilitiesItems: async (id, data) => {
    const { spells, items, ...parentData } = data;

    const existing = await characterSpellAbilitiesItemsCrud.findById(id);
    if (!existing) {
      throw new Error('Character spell abilities and items not found');
    }

    const mergedData = { ...existing, ...parentData };
    await characterSpellAbilitiesItemsCrud.update(id, mergedData);

    // Only replace spells if explicitly provided
    if (spells !== undefined && Array.isArray(spells)) {
      await characterSpellAbilitiesItemsCrud.deleteSpellsByParentId(id);
      for (const spell of spells) {
        characterSpellAbilitiesItemsService.validateSpellCategory(spell.category);
        await characterSpellAbilitiesItemsCrud.createSpell(id, spell);
      }
    }

    // Only replace items if explicitly provided
    if (items !== undefined && Array.isArray(items)) {
      await characterSpellAbilitiesItemsCrud.deleteItemsByParentId(id);
      for (const item of items) {
        await characterSpellAbilitiesItemsCrud.createItem(id, item);
      }
    }

    return await characterSpellAbilitiesItemsService.formatResponse(mergedData);
  },

  /**
   * Delete character spell abilities and items by ID
   * @param {number} id - The character spell abilities and items ID
   * @returns {Promise<Object>} Success message
   * @throws {Error} If character spell abilities and items not found
   */
  deleteCharacterSpellAbilitiesItems: async (id) => {
    const existing = await characterSpellAbilitiesItemsCrud.findById(id);
    if (!existing) {
      throw new Error('Character spell abilities and items not found');
    }
    await characterSpellAbilitiesItemsCrud.delete(id);
    return { message: 'Character spell abilities and items deleted successfully' };
  },

  /**
   * Create a single spell linked to a parent record
   * @param {number} characterSpellAbilitiesItemsId - Parent record ID
   * @param {Object} data - Spell data (name, level, description, category, damage)
   * @returns {Promise<Object>} The created spell
   */
  createSpell: async (characterSpellAbilitiesItemsId, data) => {
    characterSpellAbilitiesItemsService.validateSpellCategory(data.category);
    return await characterSpellAbilitiesItemsCrud.createSpell(characterSpellAbilitiesItemsId, data);
  },

  /**
   * Update a single spell by ID
   * @param {number} spellId - Spell ID
   * @param {Object} data - Fields to update
   * @returns {Promise<Object>} The updated spell
   * @throws {Error} If spell not found
   */
  updateSpell: async (spellId, data) => {
    const existing = await characterSpellAbilitiesItemsCrud.findSpellById(spellId);
    if (!existing) throw new Error('Spell not found');
    characterSpellAbilitiesItemsService.validateSpellCategory(data.category || existing.category);
    const merged = { ...existing, ...data };
    return await characterSpellAbilitiesItemsCrud.updateSpell(spellId, merged);
  },

  /**
   * Delete a single spell by ID
   * @param {number} spellId - Spell ID
   * @returns {Promise<Object>} Success message
   * @throws {Error} If spell not found
   */
  deleteSpell: async (spellId) => {
    const existing = await characterSpellAbilitiesItemsCrud.findSpellById(spellId);
    if (!existing) throw new Error('Spell not found');
    await characterSpellAbilitiesItemsCrud.deleteSpell(spellId);
    return { message: 'Spell deleted successfully' };
  },

  /**
   * Mark a spell as used
   * @param {number} spellId - Spell ID
   * @returns {Promise<Object>} The updated spell
   * @throws {Error} If spell not found
   */
  useSpell: async (spellId) => {
    const existing = await characterSpellAbilitiesItemsCrud.findSpellById(spellId);
    if (!existing) throw new Error('Spell not found');
    return await characterSpellAbilitiesItemsCrud.updateSpell(spellId, { ...existing, isUsed: 1 });
  },

  /**
   * Restore all used spells by parent ID
   * @param characterSpellAbilitiesItemsId
   * @returns {Promise<*>}
   */
  restoreSpells: async (characterSpellAbilitiesItemsId) => {
    const existing = await characterSpellAbilitiesItemsCrud.findById(characterSpellAbilitiesItemsId);
    if (!existing) throw new Error('Character spell abilities and items not found');
    return await characterSpellAbilitiesItemsCrud.restoreSpellsByParentId(characterSpellAbilitiesItemsId);
  },

  /**
   * Create a single item linked to a parent record
   * @param {number} characterSpellAbilitiesItemsId - Parent record ID
   * @param {Object} data - Item data (name, description)
   * @returns {Promise<Object>} The created item
   */
  createItem: async (characterSpellAbilitiesItemsId, data) => {
    return await characterSpellAbilitiesItemsCrud.createItem(characterSpellAbilitiesItemsId, data);
  },

  /**
   * Update a single item by ID
   * @param {number} itemId - Item ID
   * @param {Object} data - Fields to update
   * @returns {Promise<Object>} The updated item
   * @throws {Error} If item not found
   */
  updateItem: async (itemId, data) => {
    const existing = await characterSpellAbilitiesItemsCrud.findItemById(itemId);
    if (!existing) throw new Error('Item not found');
    const merged = { ...existing, ...data };
    return await characterSpellAbilitiesItemsCrud.updateItem(itemId, merged);
  },

  /**
   * Delete a single item by ID
   * @param {number} itemId - Item ID
   * @returns {Promise<Object>} Success message
   * @throws {Error} If item not found
   */
  deleteItem: async (itemId) => {
    const existing = await characterSpellAbilitiesItemsCrud.findItemById(itemId);
    if (!existing) throw new Error('Item not found');
    await characterSpellAbilitiesItemsCrud.deleteItem(itemId);
    return { message: 'Item deleted successfully' };
  },

  /**
   * Mark an item as used
   * @param {number} itemId - Item ID
   * @returns {Promise<Object>} The updated item
   * @throws {Error} If item not found
   */
  useItem: async (itemId) => {
    const existing = await characterSpellAbilitiesItemsCrud.findItemById(itemId);
    if (!existing) throw new Error('Item not found');
    return await characterSpellAbilitiesItemsCrud.updateItem(itemId, { ...existing, isUsed: 1 });
  },

  /**
   * Format character spell abilities and items response to include spells and items
   * @param {Object} data - The parent data object
   * @returns {Promise<Object>} The formatted response with nested spells and items
   */
  formatResponse: async (data) => {
    const spells = await characterSpellAbilitiesItemsCrud.findSpellsByParentId(data.id);
    const items = await characterSpellAbilitiesItemsCrud.findItemsByParentId(data.id);

    return {
      id: data.id,
      fkCharacterId: data.fkCharacterId,
      specialAbilities: data.specialAbilities,
      spells: spells,
      items: items,
      notes: data.notes
    };
  }
};

module.exports = characterSpellAbilitiesItemsService;
