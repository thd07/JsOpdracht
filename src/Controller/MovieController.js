const express = require('express');
const router = express.Router();

function getAllMovies(req, res, next) {
    // hier naar de service laag gaan om de data op te halen
    const view = "index"
    res.render(view, model);
}

module.exports = { getAllMovies };