const express = require('express');
const router = express.Router();
const characterController = require('../controllers/character.controller');

// GET /api/character - Get all characters
router.get('/', characterController.getAllCharacters);

// GET /api/character/:id - Get character by ID
router.get('/:id', characterController.getCharacterById);

// POST /api/character - Create new character
router.post('/', characterController.createCharacter);

// PUT /api/character/:id - Update character
router.put('/:id', characterController.updateCharacter);

// DELETE /api/character/:id - Delete character
router.delete('/:id', characterController.deleteCharacter);

module.exports = router;
