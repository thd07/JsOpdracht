const express = require('express');
const router = express.Router();
const MovieService = require('../Services/MovieService');

function getAllMovies(req, res, next) {


}
function MakeMovie(title, description, releaseYear, length, rating, specialFeatures) {

    let model = { title: title, description: description, releaseYear: releaseYear, length: length, rating: rating, specialFeatures: specialFeatures }
    MovieService.CreateMovie(model.title, model.description, model.releaseYear, model.length, model.rating, model.specialFeatures);
}

module.exports = { getAllMovies, MakeMovie };