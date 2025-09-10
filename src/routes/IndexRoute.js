const express = require('express');
const router = express.Router();
const MovieController = require('../Controller/MovieController');

// Toon alle films en formulier
router.get('/', MovieController.getAllMovies);

// Nieuwe film toevoegen
router.post('/', MovieController.makeMovie);
router.put('/', MovieController.updateMovie);

module.exports = router;
