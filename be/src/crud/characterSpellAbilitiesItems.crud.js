const db = require('../config/database');

const characterSpellAbilitiesItemsCrud = {
  /**
   * Get all character spell abilities and items from the database
   * @returns {Promise<Array>} Array of all character spell abilities and items
   */
  findAll: async () => {
    return await db.all('SELECT * FROM character_spell_abilities_items');
  },

  /**
   * Find character spell abilities and items by ID
   * @param {number} id - The character spell abilities and items ID
   * @returns {Promise<Object|null>} The character spell abilities and items object or null if not found
   */
  findById: async (id) => {
    return await db.get('SELECT * FROM character_spell_abilities_items WHERE id = ?', [id]);
  },

  /**
   * Find character spell abilities and items by character ID
   * @param {number} characterId - The character ID
   * @returns {Promise<Object|null>} The character spell abilities and items object or null if not found
   */
  findByCharacterId: async (characterId) => {
    return await db.get('SELECT * FROM character_spell_abilities_items WHERE fkCharacterId = ?', [characterId]);
  },

  /**
   * Create new character spell abilities and items
   * @param {Object} data - The character spell abilities and items data
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {string} [data.specialAbilities] - Special abilities text
   * @param {string} [data.notes] - Notes text
   * @returns {Promise<Object>} The created character spell abilities and items object
   */
  create: async (data) => {
    const { fkCharacterId, specialAbilities, notes } = data;
    const result = await db.run(
      'INSERT INTO character_spell_abilities_items (fkCharacterId, specialAbilities, notes) VALUES (?, ?, ?)',
      [fkCharacterId, specialAbilities, notes]
    );
    return await db.get('SELECT * FROM character_spell_abilities_items WHERE id = ?', [result.id]);
  },

  /**
   * Update existing character spell abilities and items
   * @param {number} id - The character spell abilities and items ID
   * @param {Object} data - The character spell abilities and items data to update
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {string} [data.specialAbilities] - Special abilities text
   * @param {string} [data.notes] - Notes text
   * @returns {Promise<Object>} The updated character spell abilities and items object
   */
  update: async (id, data) => {
    const { fkCharacterId, specialAbilities, notes } = data;
    await db.run(
      'UPDATE character_spell_abilities_items SET fkCharacterId = ?, specialAbilities = ?, notes = ? WHERE id = ?',
      [fkCharacterId, specialAbilities, notes, id]
    );
    return await db.get('SELECT * FROM character_spell_abilities_items WHERE id = ?', [id]);
  },

  /**
   * Delete character spell abilities and items by ID
   * @param {number} id - The character spell abilities and items ID
   * @returns {Promise<Object>} The result of the delete operation
   */
  delete: async (id) => {
    return await db.run('DELETE FROM character_spell_abilities_items WHERE id = ?', [id]);
  },

  // Spells CRUD
  /**
   * Find all spells by parent ID
   * @param {number} parentId - The character spell abilities and items ID
   * @returns {Promise<Array>} Array of spells
   */
  findSpellsByParentId: async (parentId) => {
    return await db.all('SELECT * FROM spells WHERE fkCharacterSpellAbilitiesItemsId = ?', [parentId]);
  },

  /**
   * Create a new spell
   * @param {number} parentId - The character spell abilities and items ID
   * @param {Object} spell - The spell data
   * @param {string} spell.name - The spell name
   * @param {number} spell.level - The spell level
   * @param {string} spell.description - The spell description
   * @param {string} spell.category - The spell category (offense, defense, stealth, utility)
   * @returns {Promise<Object>} The created spell object
   */
  createSpell: async (parentId, spell) => {
    const result = await db.run(
      'INSERT INTO spells (fkCharacterSpellAbilitiesItemsId, name, level, description, category, damage, isUsed) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [parentId, spell.name, spell.level || 0, spell.description, spell.category, spell.damage, spell.isUsed || 0]
    );
    return await db.get('SELECT * FROM spells WHERE id = ?', [result.id]);
  },

  /**
   * Find a spell by ID
   * @param {number} id - The spell ID
   * @returns {Promise<Object|null>} The spell object or null
   */
  findSpellById: async (id) => {
    return await db.get('SELECT * FROM spells WHERE id = ?', [id]);
  },

  /**
   * Update a single spell
   * @param {number} id - The spell ID
   * @param {Object} spell - The spell data
   * @returns {Promise<Object>} The updated spell object
   */
  updateSpell: async (id, spell) => {
    await db.run(
      'UPDATE spells SET name = ?, level = ?, description = ?, category = ?, damage = ?, isUsed = ? WHERE id = ?',
      [spell.name, spell.level, spell.description, spell.category, spell.damage, spell.isUsed, id]
    );
    return await db.get('SELECT * FROM spells WHERE id = ?', [id]);
  },

  /**
   * Delete a single spell by ID
   * @param {number} id - The spell ID
   * @returns {Promise<Object>} The result of the delete operation
   */
  deleteSpell: async (id) => {
    return await db.run('DELETE FROM spells WHERE id = ?', [id]);
  },

  /**
   * Delete all spells by parent ID
   * @param {number} parentId - The character spell abilities and items ID
   * @returns {Promise<Object>} The result of the delete operation
   */
  deleteSpellsByParentId: async (parentId) => {
    return await db.run('DELETE FROM spells WHERE fkCharacterSpellAbilitiesItemsId = ?', [parentId]);
  },

  /**
   * Restore all used spells by parent ID
   * @param parentId
   * @returns {Promise<*>}
   */
  restoreSpellsByParentId: async (parentId) => {
    await db.run('UPDATE spells SET isUsed = 0 WHERE fkCharacterSpellAbilitiesItemsId = ?', [parentId]);
    return await db.all('SELECT * FROM spells WHERE fkCharacterSpellAbilitiesItemsId = ?', [parentId]);
  },

  // Items CRUD
  /**
   * Find all items by parent ID
   * @param {number} parentId - The character spell abilities and items ID
   * @returns {Promise<Array>} Array of items
   */
  findItemsByParentId: async (parentId) => {
    return await db.all('SELECT * FROM items WHERE fkCharacterSpellAbilitiesItemsId = ?', [parentId]);
  },

  /**
   * Create a new item
   * @param {number} parentId - The character spell abilities and items ID
   * @param {Object} item - The item data
   * @param {string} item.name - The item name
   * @param {string} item.description - The item description
   * @returns {Promise<Object>} The created item object
   */
  createItem: async (parentId, item) => {
    const result = await db.run(
      'INSERT INTO items (fkCharacterSpellAbilitiesItemsId, name, description, isUsed) VALUES (?, ?, ?, ?)',
      [parentId, item.name, item.description, item.isUsed || 0]
    );
    return await db.get('SELECT * FROM items WHERE id = ?', [result.id]);
  },

  /**
   * Find an item by ID
   * @param {number} id - The item ID
   * @returns {Promise<Object|null>} The item object or null
   */
  findItemById: async (id) => {
    return await db.get('SELECT * FROM items WHERE id = ?', [id]);
  },

  /**
   * Update a single item
   * @param {number} id - The item ID
   * @param {Object} item - The item data
   * @returns {Promise<Object>} The updated item object
   */
  updateItem: async (id, item) => {
    await db.run(
      'UPDATE items SET name = ?, description = ?, isUsed = ? WHERE id = ?',
      [item.name, item.description, item.isUsed, id]
    );
    return await db.get('SELECT * FROM items WHERE id = ?', [id]);
  },

  /**
   * Delete a single item by ID
   * @param {number} id - The item ID
   * @returns {Promise<Object>} The result of the delete operation
   */
  deleteItem: async (id) => {
    return await db.run('DELETE FROM items WHERE id = ?', [id]);
  },

  /**
   * Delete all items by parent ID
   * @param {number} parentId - The character spell abilities and items ID
   * @returns {Promise<Object>} The result of the delete operation
   */
  deleteItemsByParentId: async (parentId) => {
    return await db.run('DELETE FROM items WHERE fkCharacterSpellAbilitiesItemsId = ?', [parentId]);
  }
};

module.exports = characterSpellAbilitiesItemsCrud;
