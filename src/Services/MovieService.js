const dao = require('../DAO/MovieDAO');

function getMovies(callback) {
    dao.getFilms((err, movies) => {
        if (err) return callback(err);
        callback(null, movies);
    });
}

function createMovie(title, description, release_year, length, rating, special_features, callback) {
    const language_id = 1;
    const rental_duration = 3;
    const rental_rate = 4.99;
    const replacement_cost = 19.99;
    const last_update = new Date();
    dao.addFilm(title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, callback);
}

function updateMovie(film_id, title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, callback) {
    const last_update = new Date();
    dao.updateFilm(film_id, title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, callback);
}

module.exports = { getMovies, createMovie, updateMovie };
