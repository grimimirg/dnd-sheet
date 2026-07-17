const characterStatsCrud = require('../crud/characterStats.crud');

const characterStatsService = {
  /**
   * Get all character stats
   * @returns {Promise<Array>} Array of all character stats
   */
  getAllCharacterStats: async () => {
    return await characterStatsCrud.findAll();
  },

  /**
   * Get character stats by ID
   * @param {number} id - The character stats ID
   * @returns {Promise<Object>} The formatted character stats object
   * @throws {Error} If character stats not found
   */
  getCharacterStatsById: async (id) => {
    const stats = await characterStatsCrud.findById(id);
    if (!stats) {
      throw new Error('Character stats not found');
    }
    return characterStatsService.formatStats(stats);
  },

  /**
   * Get character stats by character ID
   * @param {number} characterId - The character ID
   * @returns {Promise<Object>} The formatted character stats object
   * @throws {Error} If character stats not found
   */
  getCharacterStatsByCharacterId: async (characterId) => {
    const stats = await characterStatsCrud.findByCharacterId(characterId);
    if (!stats) {
      throw new Error('Character stats not found');
    }
    return characterStatsService.formatStats(stats);
  },

  /**
   * Create new character stats
   * @param {Object} data - The character stats data
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {number} data.stamina - The stamina value
   * @param {Object} data.attributes - The attributes object
   * @param {Object} data.abilities - The abilities object
   * @param {string} [data.bonusses] - Bonuses text
   * @param {string} [data.debuffs] - Debuffs text
   * @param {string} [data.notes] - Notes text
   * @returns {Promise<Object>} The formatted character stats object
   */
  createCharacterStats: async (data) => {
    const newStats = await characterStatsCrud.create(data);
    return characterStatsService.formatStats(newStats);
  },

  /**
   * Update existing character stats
   * @param {number} id - The character stats ID
   * @param {Object} data - The character stats data to update
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {number} data.stamina - The stamina value
   * @param {Object} data.attributes - The attributes object
   * @param {Object} data.abilities - The abilities object
   * @param {string} [data.bonusses] - Bonuses text
   * @param {string} [data.debuffs] - Debuffs text
   * @param {string} [data.notes] - Notes text
   * @returns {Promise<Object>} The formatted character stats object
   * @throws {Error} If character stats not found
   */
  updateCharacterStats: async (id, data) => {
    const existing = await characterStatsCrud.findById(id);
    if (!existing) {
      throw new Error('Character stats not found');
    }
    const existingFormatted = characterStatsService.formatStats(existing);
    const mergedData = {
      ...existingFormatted,
      ...data,
      attributes: { ...existingFormatted.attributes, ...data.attributes },
      abilities: { ...existingFormatted.abilities, ...data.abilities },
    };
    const updatedStats = await characterStatsCrud.update(id, mergedData);
    return characterStatsService.formatStats(updatedStats);
  },

  /**
   * Delete character stats by ID
   * @param {number} id - The character stats ID
   * @returns {Promise<Object>} Success message
   * @throws {Error} If character stats not found
   */
  deleteCharacterStats: async (id) => {
    const existing = await characterStatsCrud.findById(id);
    if (!existing) {
      throw new Error('Character stats not found');
    }
    await characterStatsCrud.delete(id);
    return { message: 'Character stats deleted successfully' };
  },

  /**
   * Format character stats to match API specification
   * @param {Object} stats - The raw stats from database
   * @returns {Object} The formatted stats object with nested attributes and abilities
   */
  formatStats: (stats) => {
    return {
      id: stats.id,
      fkCharacterId: stats.fkCharacterId,
      stamina: stats.stamina,
      attributes: {
        strength: stats.strength,
        dexterity: stats.dexterity,
        constitution: stats.constitution,
        intelligence: stats.intelligence,
        wisdom: stats.wisdom,
        charisma: stats.charisma
      },
      abilities: {
        acrobatics: stats.acrobatics,
        animalHandling: stats.animalHandling,
        arcana: stats.arcana,
        athletics: stats.athletics,
        deception: stats.deception,
        history: stats.history,
        insight: stats.insight,
        intimidation: stats.intimidation,
        medicine: stats.medicine,
        nature: stats.nature,
        perception: stats.perception,
        performance: stats.performance,
        persuasion: stats.persuasion,
        religion: stats.religion,
        sleightOfHand: stats.sleightOfHand,
        stealth: stats.stealth,
        survival: stats.survival
      },
      bonusses: stats.bonusses,
      debuffs: stats.debuffs,
      notes: stats.notes
    };
  }
};

module.exports = characterStatsService;
