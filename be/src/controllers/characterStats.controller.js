const characterStatsService = require('../services/characterStats.service');

const characterStatsController = {
  /**
   * Get all character stats
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  getAllCharacterStats: async (req, res) => {
    try {
      const stats = await characterStatsService.getAllCharacterStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Get character stats by ID
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character stats ID
   * @param {Object} res - Express response object
   */
  getCharacterStatsById: async (req, res) => {
    try {
      const { id } = req.params;
      const stats = await characterStatsService.getCharacterStatsById(id);
      res.json(stats);
    } catch (error) {
      if (error.message === 'Character stats not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Get character stats by character ID
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.characterId - Character ID
   * @param {Object} res - Express response object
   */
  getCharacterStatsByCharacterId: async (req, res) => {
    try {
      const { characterId } = req.params;
      const stats = await characterStatsService.getCharacterStatsByCharacterId(characterId);
      res.json(stats);
    } catch (error) {
      if (error.message === 'Character stats not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Create new character stats
   * @param {Object} req - Express request object
   * @param {Object} req.body - Request body
   * @param {Object} res - Express response object
   */
  createCharacterStats: async (req, res) => {
    try {
      const newStats = await characterStatsService.createCharacterStats(req.body);
      res.status(201).json(newStats);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Update character stats
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character stats ID
   * @param {Object} req.body - Request body
   * @param {Object} res - Express response object
   */
  updateCharacterStats: async (req, res) => {
    try {
      const { id } = req.params;
      const updatedStats = await characterStatsService.updateCharacterStats(id, req.body);
      res.json(updatedStats);
    } catch (error) {
      if (error.message === 'Character stats not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Delete character stats
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character stats ID
   * @param {Object} res - Express response object
   */
  deleteCharacterStats: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await characterStatsService.deleteCharacterStats(id);
      res.json(result);
    } catch (error) {
      if (error.message === 'Character stats not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = characterStatsController;
