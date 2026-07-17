const db = require('../config/database');

const characterStatsCrud = {
  /**
   * Get all character stats from the database
   * @returns {Promise<Array>} Array of all character stats
   */
  findAll: async () => {
    return await db.all('SELECT * FROM character_stats');
  },

  /**
   * Find character stats by ID
   * @param {number} id - The character stats ID
   * @returns {Promise<Object|null>} The character stats object or null if not found
   */
  findById: async (id) => {
    return await db.get('SELECT * FROM character_stats WHERE id = ?', [id]);
  },

  /**
   * Find character stats by character ID
   * @param {number} characterId - The character ID
   * @returns {Promise<Object|null>} The character stats object or null if not found
   */
  findByCharacterId: async (characterId) => {
    return await db.get('SELECT * FROM character_stats WHERE fkCharacterId = ?', [characterId]);
  },

  /**
   * Create new character stats
   * @param {Object} data - The character stats data
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {number} data.stamina - The stamina value
   * @param {Object} data.attributes - The attributes object
   * @param {number} [data.attributes.strength] - Strength attribute (default: 10)
   * @param {number} [data.attributes.dexterity] - Dexterity attribute (default: 10)
   * @param {number} [data.attributes.constitution] - Constitution attribute (default: 10)
   * @param {number} [data.attributes.intelligence] - Intelligence attribute (default: 10)
   * @param {number} [data.attributes.wisdom] - Wisdom attribute (default: 10)
   * @param {number} [data.attributes.charisma] - Charisma attribute (default: 10)
   * @param {Object} data.abilities - The abilities object
   * @param {number} [data.abilities.acrobatics] - Acrobatics ability (default: 0)
   * @param {number} [data.abilities.animalHandling] - Animal handling ability (default: 0)
   * @param {number} [data.abilities.arcana] - Arcana ability (default: 0)
   * @param {number} [data.abilities.athletics] - Athletics ability (default: 0)
   * @param {number} [data.abilities.deception] - Deception ability (default: 0)
   * @param {number} [data.abilities.history] - History ability (default: 0)
   * @param {number} [data.abilities.insight] - Insight ability (default: 0)
   * @param {number} [data.abilities.intimidation] - Intimidation ability (default: 0)
   * @param {number} [data.abilities.medicine] - Medicine ability (default: 0)
   * @param {number} [data.abilities.nature] - Nature ability (default: 0)
   * @param {number} [data.abilities.perception] - Perception ability (default: 0)
   * @param {number} [data.abilities.performance] - Performance ability (default: 0)
   * @param {number} [data.abilities.persuasion] - Persuasion ability (default: 0)
   * @param {number} [data.abilities.religion] - Religion ability (default: 0)
   * @param {number} [data.abilities.sleightOfHand] - Sleight of hand ability (default: 0)
   * @param {number} [data.abilities.stealth] - Stealth ability (default: 0)
   * @param {number} [data.abilities.survival] - Survival ability (default: 0)
   * @param {string} [data.bonusses] - Bonuses text
   * @param {string} [data.debuffs] - Debuffs text
   * @param {string} [data.notes] - Notes text
   * @returns {Promise<Object>} The created character stats object
   */
  create: async (data) => {
    const {
      fkCharacterId,
      stamina,
      attributes,
      abilities,
      bonusses,
      debuffs,
      notes
    } = data;

    const result = await db.run(
      `INSERT INTO character_stats (
        fkCharacterId, stamina, strength, dexterity, constitution, intelligence, wisdom, charisma,
        acrobatics, animalHandling, arcana, athletics, deception, history, insight, intimidation,
        medicine, nature, perception, performance, persuasion, religion, sleightOfHand, stealth, survival,
        bonusses, debuffs, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        fkCharacterId,
        stamina,
        attributes?.strength || 10,
        attributes?.dexterity || 10,
        attributes?.constitution || 10,
        attributes?.intelligence || 10,
        attributes?.wisdom || 10,
        attributes?.charisma || 10,
        abilities?.acrobatics || 0,
        abilities?.animalHandling || 0,
        abilities?.arcana || 0,
        abilities?.athletics || 0,
        abilities?.deception || 0,
        abilities?.history || 0,
        abilities?.insight || 0,
        abilities?.intimidation || 0,
        abilities?.medicine || 0,
        abilities?.nature || 0,
        abilities?.perception || 0,
        abilities?.performance || 0,
        abilities?.persuasion || 0,
        abilities?.religion || 0,
        abilities?.sleightOfHand || 0,
        abilities?.stealth || 0,
        abilities?.survival || 0,
        bonusses,
        debuffs,
        notes
      ]
    );

    return await db.get('SELECT * FROM character_stats WHERE id = ?', [result.id]);
  },

  /**
   * Update existing character stats
   * @param {number} id - The character stats ID
   * @param {Object} data - The character stats data to update
   * @param {number} data.fkCharacterId - The character ID foreign key
   * @param {number} data.stamina - The stamina value
   * @param {Object} data.attributes - The attributes object
   * @param {number} [data.attributes.strength] - Strength attribute (default: 10)
   * @param {number} [data.attributes.dexterity] - Dexterity attribute (default: 10)
   * @param {number} [data.attributes.constitution] - Constitution attribute (default: 10)
   * @param {number} [data.attributes.intelligence] - Intelligence attribute (default: 10)
   * @param {number} [data.attributes.wisdom] - Wisdom attribute (default: 10)
   * @param {number} [data.attributes.charisma] - Charisma attribute (default: 10)
   * @param {Object} data.abilities - The abilities object
   * @param {number} [data.abilities.acrobatics] - Acrobatics ability (default: 0)
   * @param {number} [data.abilities.animalHandling] - Animal handling ability (default: 0)
   * @param {number} [data.abilities.arcana] - Arcana ability (default: 0)
   * @param {number} [data.abilities.athletics] - Athletics ability (default: 0)
   * @param {number} [data.abilities.deception] - Deception ability (default: 0)
   * @param {number} [data.abilities.history] - History ability (default: 0)
   * @param {number} [data.abilities.insight] - Insight ability (default: 0)
   * @param {number} [data.abilities.intimidation] - Intimidation ability (default: 0)
   * @param {number} [data.abilities.medicine] - Medicine ability (default: 0)
   * @param {number} [data.abilities.nature] - Nature ability (default: 0)
   * @param {number} [data.abilities.perception] - Perception ability (default: 0)
   * @param {number} [data.abilities.performance] - Performance ability (default: 0)
   * @param {number} [data.abilities.persuasion] - Persuasion ability (default: 0)
   * @param {number} [data.abilities.religion] - Religion ability (default: 0)
   * @param {number} [data.abilities.sleightOfHand] - Sleight of hand ability (default: 0)
   * @param {number} [data.abilities.stealth] - Stealth ability (default: 0)
   * @param {number} [data.abilities.survival] - Survival ability (default: 0)
   * @param {string} [data.bonusses] - Bonuses text
   * @param {string} [data.debuffs] - Debuffs text
   * @param {string} [data.notes] - Notes text
   * @returns {Promise<Object>} The updated character stats object
   */
  update: async (id, data) => {
    const {
      fkCharacterId,
      stamina,
      attributes,
      abilities,
      bonusses,
      debuffs,
      notes
    } = data;

    await db.run(
      `UPDATE character_stats SET 
        fkCharacterId = ?, stamina = ?, strength = ?, dexterity = ?, constitution = ?, 
        intelligence = ?, wisdom = ?, charisma = ?, acrobatics = ?, animalHandling = ?, 
        arcana = ?, athletics = ?, deception = ?, history = ?, insight = ?, 
        intimidation = ?, medicine = ?, nature = ?, perception = ?, performance = ?, 
        persuasion = ?, religion = ?, sleightOfHand = ?, stealth = ?, survival = ?, 
        bonusses = ?, debuffs = ?, notes = ? WHERE id = ?`,
      [
        fkCharacterId,
        stamina,
        attributes?.strength || 10,
        attributes?.dexterity || 10,
        attributes?.constitution || 10,
        attributes?.intelligence || 10,
        attributes?.wisdom || 10,
        attributes?.charisma || 10,
        abilities?.acrobatics || 0,
        abilities?.animalHandling || 0,
        abilities?.arcana || 0,
        abilities?.athletics || 0,
        abilities?.deception || 0,
        abilities?.history || 0,
        abilities?.insight || 0,
        abilities?.intimidation || 0,
        abilities?.medicine || 0,
        abilities?.nature || 0,
        abilities?.perception || 0,
        abilities?.performance || 0,
        abilities?.persuasion || 0,
        abilities?.religion || 0,
        abilities?.sleightOfHand || 0,
        abilities?.stealth || 0,
        abilities?.survival || 0,
        bonusses,
        debuffs,
        notes,
        id
      ]
    );

    return await db.get('SELECT * FROM character_stats WHERE id = ?', [id]);
  },

  /**
   * Delete character stats by ID
   * @param {number} id - The character stats ID
   * @returns {Promise<Object>} The result of the delete operation
   */
  delete: async (id) => {
    return await db.run('DELETE FROM character_stats WHERE id = ?', [id]);
  }
};

module.exports = characterStatsCrud;
