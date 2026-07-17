const characterService = require('../services/character.service');

const characterController = {
  /**
   * Get all characters
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  getAllCharacters: async (req, res) => {
    try {
      const characters = await characterService.getAllCharacters();
      res.json(characters);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Get character by ID
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character ID
   * @param {Object} res - Express response object
   */
  getCharacterById: async (req, res) => {
    try {
      const { id } = req.params;
      const character = await characterService.getCharacterById(id);
      res.json(character);
    } catch (error) {
      if (error.message === 'Character not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },


  /**
   * Create new character
   * @param {Object} req - Express request object
   * @param {Object} req.body - Request body
   * @param {Object} res - Express response object
   */
  createCharacter: async (req, res) => {
    try {
      const newCharacter = await characterService.createCharacter(req.body);
      res.status(201).json(newCharacter);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Update character
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character ID
   * @param {Object} req.body - Request body
   * @param {Object} res - Express response object
   */
  updateCharacter: async (req, res) => {
    try {
      const { id } = req.params;
      const updatedCharacter = await characterService.updateCharacter(id, req.body);
      res.json(updatedCharacter);
    } catch (error) {
      if (error.message === 'Character not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Delete character
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character ID
   * @param {Object} res - Express response object
   */
  deleteCharacter: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await characterService.deleteCharacter(id);
      res.json(result);
    } catch (error) {
      if (error.message === 'Character not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = characterController;
