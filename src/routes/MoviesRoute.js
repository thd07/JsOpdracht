const express = require('express');
const router = express.Router();
const MovieController = require('../Controller/MovieController');
// browser kan alleen get en post, dus put en delete via post

router.get('/', MovieController.getAllMovies);
router.get('/search', MovieController.searchMovie)

// Nieuwe film toevoegen
router.post('/new', MovieController.makeMovie);


router.post('/:Id/edit', MovieController.updateMovie);
router.post('/:id/delete', MovieController.deleteMovie);

module.exports = router;
