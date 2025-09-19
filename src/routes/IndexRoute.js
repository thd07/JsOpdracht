const express = require('express');
const router = express.Router();
const MovieController = require('../Controller/MovieController');

router.get('/', (req, res, next) => {
    const view = 'index';
    const model = { title: 'Home' };
    res.render(view, model);
});


module.exports = router;
