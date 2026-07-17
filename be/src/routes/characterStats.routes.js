const express = require('express');
const router = express.Router();
const characterStatsController = require('../controllers/characterStats.controller');

// GET /api/character-stats - Get all character stats
router.get('/', characterStatsController.getAllCharacterStats);

// GET /api/character-stats/:id - Get character stats by ID
router.get('/:id', characterStatsController.getCharacterStatsById);

// GET /api/character-stats/character/:characterId - Get character stats by character ID
router.get('/character/:characterId', characterStatsController.getCharacterStatsByCharacterId);

// POST /api/character-stats - Create new character stats
router.post('/', characterStatsController.createCharacterStats);

// PUT /api/character-stats/:id - Update character stats
router.put('/:id', characterStatsController.updateCharacterStats);

// DELETE /api/character-stats/:id - Delete character stats
router.delete('/:id', characterStatsController.deleteCharacterStats);

module.exports = router;
