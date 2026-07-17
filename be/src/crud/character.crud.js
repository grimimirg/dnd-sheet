const db = require('../config/database');

const characterCrud = {
  /**
   * Get all characters from the database
   * @returns {Promise<Array>} Array of all characters
   */
  findAll: async () => {
    return await db.all('SELECT * FROM characters');
  },

  /**
   * Find a character by ID
   * @param {number} id - The character ID
   * @returns {Promise<Object|null>} The character object or null if not found
   */
  findById: async (id) => {
    return await db.get('SELECT * FROM characters WHERE id = ?', [id]);
  },


  /**
   * Create a new character
   * @param {Object} data - The character data
   * @param {string} data.characterName - The character name
   * @param {string} [data.image] - The character image path
   * @param {string} [data.description] - The character description
   * @returns {Promise<Object>} The created character object
   */
  create: async (data) => {
    const { characterName, image, description } = data;
    const result = await db.run(
      'INSERT INTO characters (characterName, image, description) VALUES (?, ?, ?)',
      [characterName, image, description]
    );
    return await db.get('SELECT * FROM characters WHERE id = ?', [result.id]);
  },

  /**
   * Update an existing character
   * @param {number} id - The character ID
   * @param {Object} data - The character data to update
   * @param {string} data.characterName - The character name
   * @param {string} [data.image] - The character image path
   * @param {string} [data.description] - The character description
   * @returns {Promise<Object>} The updated character object
   */
  update: async (id, data) => {
    const { characterName, image, description } = data;
    await db.run(
      'UPDATE characters SET characterName = ?, image = ?, description = ? WHERE id = ?',
      [characterName, image, description, id]
    );
    return await db.get('SELECT * FROM characters WHERE id = ?', [id]);
  },

  /**
   * Delete a character by ID
   * @param {number} id - The character ID
   * @returns {Promise<Object>} The result of the delete operation
   */
  delete: async (id) => {
    return await db.run('DELETE FROM characters WHERE id = ?', [id]);
  }
};

module.exports = characterCrud;
