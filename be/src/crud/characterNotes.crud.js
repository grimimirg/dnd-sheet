const db = require('../config/database');

const characterNotesCrud = {
  /**
   * Get all character notes from the database
   * @returns {Promise<Array>} Array of all character notes
   */
  findAll: async () => {
    return await db.all('SELECT * FROM character_notes');
  },

  /**
   * Find character notes by ID
   * @param {number} id - The character notes ID
   * @returns {Promise<Object|null>} The character notes object or null if not found
   */
  findById: async (id) => {
    return await db.get('SELECT * FROM character_notes WHERE id = ?', [id]);
  },

  /**
   * Find character notes by character ID
   * @param {number} characterId - The character ID
   * @returns {Promise<Object|null>} The character notes object or null if not found
   */
  findByCharacterId: async (characterId) => {
    return await db.get('SELECT * FROM character_notes WHERE fkCharacterId = ?', [characterId]);
  },

  /**
   * Create new character notes
   * @param {Object} data - The character notes data
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {string} data.notes - The notes text
   * @returns {Promise<Object>} The created character notes object
   */
  create: async (data) => {
    const { fkCharacterId, notes } = data;
    const result = await db.run(
      'INSERT INTO character_notes (fkCharacterId, notes) VALUES (?, ?)',
      [fkCharacterId, notes]
    );
    return await db.get('SELECT * FROM character_notes WHERE id = ?', [result.id]);
  },

  /**
   * Update existing character notes
   * @param {number} id - The character notes ID
   * @param {Object} data - The character notes data to update
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {string} data.notes - The notes text
   * @returns {Promise<Object>} The updated character notes object
   */
  update: async (id, data) => {
    const { fkCharacterId, notes } = data;
    await db.run(
      'UPDATE character_notes SET fkCharacterId = ?, notes = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [fkCharacterId, notes, id]
    );
    return await db.get('SELECT * FROM character_notes WHERE id = ?', [id]);
  },

  /**
   * Delete character notes by ID
   * @param {number} id - The character notes ID
   * @returns {Promise<Object>} The result of the delete operation
   */
  delete: async (id) => {
    return await db.run('DELETE FROM character_notes WHERE id = ?', [id]);
  }
};

module.exports = characterNotesCrud;
