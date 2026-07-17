const characterNotesCrud = require('../crud/characterNotes.crud');

const characterNotesService = {
  /**
   * Get all character notes
   * @returns {Promise<Array>} Array of all character notes
   */
  getAllCharacterNotes: async () => {
    return await characterNotesCrud.findAll();
  },

  /**
   * Get character notes by ID
   * @param {number} id - The character notes ID
   * @returns {Promise<Object>} The character notes object
   * @throws {Error} If character notes not found
   */
  getCharacterNotesById: async (id) => {
    const notes = await characterNotesCrud.findById(id);
    if (!notes) {
      throw new Error('Character notes not found');
    }
    return notes;
  },

  /**
   * Get character notes by character ID
   * @param {number} characterId - The character ID
   * @returns {Promise<Object>} The character notes object
   * @throws {Error} If character notes not found
   */
  getCharacterNotesByCharacterId: async (characterId) => {
    const notes = await characterNotesCrud.findByCharacterId(characterId);
    if (!notes) {
      throw new Error('Character notes not found');
    }
    return notes;
  },

  /**
   * Create new character notes
   * @param {Object} data - The character notes data
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {string} data.notes - The notes text
   * @returns {Promise<Object>} The created character notes object
   */
  createCharacterNotes: async (data) => {
    return await characterNotesCrud.create(data);
  },

  /**
   * Update existing character notes
   * @param {number} id - The character notes ID
   * @param {Object} data - The character notes data to update
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {string} data.notes - The notes text
   * @returns {Promise<Object>} The updated character notes object
   * @throws {Error} If character notes not found
   */
  updateCharacterNotes: async (id, data) => {
    const existing = await characterNotesCrud.findById(id);
    if (!existing) {
      throw new Error('Character notes not found');
    }
    return await characterNotesCrud.update(id, data);
  },

  /**
   * Delete character notes by ID
   * @param {number} id - The character notes ID
   * @returns {Promise<Object>} Success message
   * @throws {Error} If character notes not found
   */
  deleteCharacterNotes: async (id) => {
    const existing = await characterNotesCrud.findById(id);
    if (!existing) {
      throw new Error('Character notes not found');
    }
    await characterNotesCrud.delete(id);
    return { message: 'Character notes deleted successfully' };
  }
};

module.exports = characterNotesService;
