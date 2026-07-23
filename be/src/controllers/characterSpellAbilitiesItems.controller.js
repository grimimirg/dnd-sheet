const characterSpellAbilitiesItemsService = require('../services/characterSpellAbilitiesItems.service');

const characterSpellAbilitiesItemsController = {
  /**
   * Get all character spell abilities and items
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  getAllCharacterSpellAbilitiesItems: async (req, res) => {
    try {
      const data = await characterSpellAbilitiesItemsService.getAllCharacterSpellAbilitiesItems();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Get character spell abilities and items by ID
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character spell abilities and items ID
   * @param {Object} res - Express response object
   */
  getCharacterSpellAbilitiesItemsById: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await characterSpellAbilitiesItemsService.getCharacterSpellAbilitiesItemsById(id);
      res.json(data);
    } catch (error) {
      if (error.message === 'Character spell abilities and items not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Get character spell abilities and items by character ID
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.characterId - Character ID
   * @param {Object} res - Express response object
   */
  getCharacterSpellAbilitiesItemsByCharacterId: async (req, res) => {
    try {
      const { characterId } = req.params;
      const data = await characterSpellAbilitiesItemsService.getCharacterSpellAbilitiesItemsByCharacterId(characterId);
      res.json(data);
    } catch (error) {
      if (error.message === 'Character spell abilities and items not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Create new character spell abilities and items
   * @param {Object} req - Express request object
   * @param {Object} req.body - Request body
   * @param {Object} res - Express response object
   */
  createCharacterSpellAbilitiesItems: async (req, res) => {
    try {
      const newData = await characterSpellAbilitiesItemsService.createCharacterSpellAbilitiesItems(req.body);
      res.status(201).json(newData);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Update character spell abilities and items
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character spell abilities and items ID
   * @param {Object} req.body - Request body
   * @param {Object} res - Express response object
   */
  updateCharacterSpellAbilitiesItems: async (req, res) => {
    try {
      const { id } = req.params;
      const updatedData = await characterSpellAbilitiesItemsService.updateCharacterSpellAbilitiesItems(id, req.body);
      res.json(updatedData);
    } catch (error) {
      if (error.message === 'Character spell abilities and items not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Delete character spell abilities and items
   * @param {Object} req - Express request object
   * @param {Object} req.params - Request parameters
   * @param {string} req.params.id - Character spell abilities and items ID
   * @param {Object} res - Express response object
   */
  deleteCharacterSpellAbilitiesItems: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await characterSpellAbilitiesItemsService.deleteCharacterSpellAbilitiesItems(id);
      res.json(result);
    } catch (error) {
      if (error.message === 'Character spell abilities and items not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  // ─── Spell endpoints ────────────────────────────────────────────────────────

  createSpell: async (req, res) => {
    try {
      const { characterSpellAbilitiesItemsId, ...spellData } = req.body;
      const spell = await characterSpellAbilitiesItemsService.createSpell(characterSpellAbilitiesItemsId, spellData);
      res.status(201).json(spell);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  updateSpell: async (req, res) => {
    try {
      const { id } = req.params;
      const spell = await characterSpellAbilitiesItemsService.updateSpell(id, req.body);
      res.json(spell);
    } catch (error) {
      if (error.message === 'Spell not found') return res.status(404).json({ error: error.message });
      res.status(500).json({ error: error.message });
    }
  },

  deleteSpell: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await characterSpellAbilitiesItemsService.deleteSpell(id);
      res.json(result);
    } catch (error) {
      if (error.message === 'Spell not found') return res.status(404).json({ error: error.message });
      res.status(500).json({ error: error.message });
    }
  },

  useSpell: async (req, res) => {
    try {
      const { id } = req.params;
      const spell = await characterSpellAbilitiesItemsService.useSpell(id);
      res.json(spell);
    } catch (error) {
      if (error.message === 'Spell not found') return res.status(404).json({ error: error.message });
      res.status(500).json({ error: error.message });
    }
  },

  restoreSpells: async (req, res) => {
    try {
      const { id } = req.params;
      const spells = await characterSpellAbilitiesItemsService.restoreSpells(id);
      res.json(spells);
    } catch (error) {
      if (error.message === 'Character spell abilities and items not found') return res.status(404).json({ error: error.message });
      res.status(500).json({ error: error.message });
    }
  },

  // ─── Item endpoints ─────────────────────────────────────────────────────────

  createItem: async (req, res) => {
    try {
      const { characterSpellAbilitiesItemsId, ...itemData } = req.body;
      const item = await characterSpellAbilitiesItemsService.createItem(characterSpellAbilitiesItemsId, itemData);
      res.status(201).json(item);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  updateItem: async (req, res) => {
    try {
      const { id } = req.params;
      const item = await characterSpellAbilitiesItemsService.updateItem(id, req.body);
      res.json(item);
    } catch (error) {
      if (error.message === 'Item not found') return res.status(404).json({ error: error.message });
      res.status(500).json({ error: error.message });
    }
  },

  deleteItem: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await characterSpellAbilitiesItemsService.deleteItem(id);
      res.json(result);
    } catch (error) {
      if (error.message === 'Item not found') return res.status(404).json({ error: error.message });
      res.status(500).json({ error: error.message });
    }
  },

  useItem: async (req, res) => {
    try {
      const { id } = req.params;
      const item = await characterSpellAbilitiesItemsService.useItem(id);
      res.json(item);
    } catch (error) {
      if (error.message === 'Item not found') return res.status(404).json({ error: error.message });
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = characterSpellAbilitiesItemsController;
