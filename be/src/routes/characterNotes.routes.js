const express = require('express');
const router = express.Router();
const characterNotesController = require('../controllers/characterNotes.controller');

// GET /api/character-notes - Get all character notes
router.get('/', characterNotesController.getAllCharacterNotes);

// GET /api/character-notes/:id - Get character notes by ID
router.get('/:id', characterNotesController.getCharacterNotesById);

// GET /api/character-notes/character/:characterId - Get character notes by character ID
router.get('/character/:characterId', characterNotesController.getCharacterNotesByCharacterId);

// POST /api/character-notes - Create new character notes
router.post('/', characterNotesController.createCharacterNotes);

// PUT /api/character-notes/:id - Update character notes
router.put('/:id', characterNotesController.updateCharacterNotes);

// DELETE /api/character-notes/:id - Delete character notes
router.delete('/:id', characterNotesController.deleteCharacterNotes);

module.exports = router;
