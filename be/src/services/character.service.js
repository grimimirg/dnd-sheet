const characterCrud = require('../crud/character.crud');

const characterService = {
  /**
   * Get all characters
   * @returns {Promise<Array>} Array of all characters
   */
  getAllCharacters: async () => {
    return await characterCrud.findAll();
  },

  /**
   * Get character by ID
   * @param {number} id - The character ID
   * @returns {Promise<Object>} The character object
   * @throws {Error} If character not found
   */
  getCharacterById: async (id) => {
    const character = await characterCrud.findById(id);
    if (!character) {
      throw new Error('Character not found');
    }
    return character;
  },


  /**
   * Create a new character
   * @param {Object} data - The character data
   * @param {string} data.characterName - The character name
   * @param {string} [data.image] - The character image path
   * @param {string} [data.description] - The character description
   * @returns {Promise<Object>} The created character object
   */
  createCharacter: async (data) => {
    return await characterCrud.create(data);
  },

  /**
   * Update an existing character
   * @param {number} id - The character ID
   * @param {Object} data - The character data to update
   * @param {string} data.characterName - The character name
   * @param {string} [data.image] - The character image path
   * @param {string} [data.description] - The character description
   * @returns {Promise<Object>} The updated character object
   * @throws {Error} If character not found
   */
  updateCharacter: async (id, data) => {
    const existing = await characterCrud.findById(id);
    if (!existing) {
      throw new Error('Character not found');
    }
    return await characterCrud.update(id, { ...existing, ...data });
  },

  /**
   * Delete a character by ID
   * @param {number} id - The character ID
   * @returns {Promise<Object>} Success message
   * @throws {Error} If character not found
   */
  deleteCharacter: async (id) => {
    const existing = await characterCrud.findById(id);
    if (!existing) {
      throw new Error('Character not found');
    }
    await characterCrud.delete(id);
    return { message: 'Character deleted successfully' };
  }
};

module.exports = characterService;
