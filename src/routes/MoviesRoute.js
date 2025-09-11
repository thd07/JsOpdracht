const express = require('express');
const router = express.Router();
const MovieController = require('../Controller/Moviecontroller');
// browser kan alleen get en post, dus put en delete via post

// Toon alle films en formulier
// router.get('/', MovieController.getAllMovies);

router.get('/', MovieController.getAllMovies, (req, res, next) => {

    const view = 'Movies';
    const model = { title: 'real Movies', films: films };
    res.render(view, model);
});




// Nieuwe film toevoegen
router.post('/new', MovieController.makeMovie);

// router.get('/:Id/edit', MovieController.getMovieById); // nog niet gemaakt

router.post('/:Id/edit', MovieController.updateMovie);

module.exports = router;
