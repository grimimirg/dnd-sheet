const express = require('express');
const router = express.Router();
const characterSpellAbilitiesItemsController = require('../controllers/characterSpellAbilitiesItems.controller');

// GET /api/character-spell-abilities-and-items - Get all character spell abilities and items
router.get('/', characterSpellAbilitiesItemsController.getAllCharacterSpellAbilitiesItems);

// ─── Spell routes ────────────────────────────────────────────────────────────
router.post('/spells', characterSpellAbilitiesItemsController.createSpell);
router.put('/spells/:id', characterSpellAbilitiesItemsController.updateSpell);
router.delete('/spells/:id', characterSpellAbilitiesItemsController.deleteSpell);
router.patch('/spells/:id/use', characterSpellAbilitiesItemsController.useSpell);
router.patch('/:id/spells/restore', characterSpellAbilitiesItemsController.restoreSpells);

// ─── Item routes ─────────────────────────────────────────────────────────────
router.post('/items', characterSpellAbilitiesItemsController.createItem);
router.put('/items/:id', characterSpellAbilitiesItemsController.updateItem);
router.delete('/items/:id', characterSpellAbilitiesItemsController.deleteItem);
router.patch('/items/:id/use', characterSpellAbilitiesItemsController.useItem);

// GET /api/character-spell-abilities-and-items/:id - Get by ID
router.get('/:id', characterSpellAbilitiesItemsController.getCharacterSpellAbilitiesItemsById);

// GET /api/character-spell-abilities-and-items/character/:characterId - Get by character ID
router.get('/character/:characterId', characterSpellAbilitiesItemsController.getCharacterSpellAbilitiesItemsByCharacterId);

// POST /api/character-spell-abilities-and-items - Create new character spell abilities and items
router.post('/', characterSpellAbilitiesItemsController.createCharacterSpellAbilitiesItems);

// PUT /api/character-spell-abilities-and-items/:id - Update character spell abilities and items
router.put('/:id', characterSpellAbilitiesItemsController.updateCharacterSpellAbilitiesItems);

// DELETE /api/character-spell-abilities-and-items/:id - Delete character spell abilities and items
router.delete('/:id', characterSpellAbilitiesItemsController.deleteCharacterSpellAbilitiesItems);

module.exports = router;
