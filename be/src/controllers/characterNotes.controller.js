const characterNotesService = require('../services/characterNotes.service');

const characterNotesController = {
  /**
   * Get all character notes
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  getAllCharacterNotes: async (req, res) => {
    try {
      const notes = await characterNotesService.getAllCharacterNotes();
      res.json(notes);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Get character notes by ID
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character notes ID
   * @param {Object} res - Express response object
   */
  getCharacterNotesById: async (req, res) => {
    try {
      const { id } = req.params;
      const notes = await characterNotesService.getCharacterNotesById(id);
      res.json(notes);
    } catch (error) {
      if (error.message === 'Character notes not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Get character notes by character ID
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.characterId - Character ID
   * @param {Object} res - Express response object
   */
  getCharacterNotesByCharacterId: async (req, res) => {
    try {
      const { characterId } = req.params;
      const notes = await characterNotesService.getCharacterNotesByCharacterId(characterId);
      res.json(notes);
    } catch (error) {
      if (error.message === 'Character notes not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Create new character notes
   * @param {Object} req - Express request object
   * @param {Object} req.body - Request body
   * @param {Object} res - Express response object
   */
  createCharacterNotes: async (req, res) => {
    try {
      const newNotes = await characterNotesService.createCharacterNotes(req.body);
      res.status(201).json(newNotes);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Update character notes
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character notes ID
   * @param {Object} req.body - Request body
   * @param {Object} res - Express response object
   */
  updateCharacterNotes: async (req, res) => {
    try {
      const { id } = req.params;
      const updatedNotes = await characterNotesService.updateCharacterNotes(id, req.body);
      res.json(updatedNotes);
    } catch (error) {
      if (error.message === 'Character notes not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Delete character notes
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character notes ID
   * @param {Object} res - Express response object
   */
  deleteCharacterNotes: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await characterNotesService.deleteCharacterNotes(id);
      res.json(result);
    } catch (error) {
      if (error.message === 'Character notes not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = characterNotesController;
