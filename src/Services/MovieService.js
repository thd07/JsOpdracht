const dao = require('../DAO/MovieDAO');

function getMovies() {
    let movies = dao.getFilms()
    return movies;
}

function CreateMovie(title, description, releaseYear, length, rating, specialFeatures) {
    const language_id = 1; // default language_id
    const rental_duration = 3; // default rental_duration
    const rental_rate = 4.99; // default rental_rate
    const replacement_cost = 19.99; // default replacement_cost
    const last_update = new Date(); // current timestamp

    dao.addFilm(title, description, releaseYear, language_id, rental_duration, rental_rate, length, replacement_cost, rating, specialFeatures, last_update, (err, result) => {
        if (err) {
            console.error('Error adding movie:', err);
        } else {
            console.log('Movie added successfully:', result);
        }
    });
}

module.exports = { getMovies, CreateMovie };