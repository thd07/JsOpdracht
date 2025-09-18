const dao = require('../DAO/MovieDAO');
const ITEMS_PER_PAGE = 50;

function getMovies(page, callback) {
    const currentPage = parseInt(page, 10) || 1;
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;
    dao.getFilms(ITEMS_PER_PAGE, offset, (err, movies, totalCount) => {
        if (err) return callback(err);
        const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
        const edgeCount = 5;
        let pages = [];
        for (let i = 1; i <= Math.min(edgeCount, totalPages); i++) pages.push(i);
        if (totalPages > 2 * edgeCount) pages.push('...');
        for (let i = Math.max(totalPages - edgeCount + 1, edgeCount + 1); i <= totalPages; i++)
            pages.push(i);

        callback(null, { movies, totalPages, currentPage, pages });
    });
}

module.exports = { getMovies };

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

function deleteMovie(film_id, callback) {
    dao.deleteFilm(film_id, callback)
}
function searchMovie(searchterm, page, callback) {
    const currentPage = parseInt(page, 10) || 1;
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;
    dao.searchMovie(ITEMS_PER_PAGE, offset, searchterm, (err, movies, totalCount) => {
        if (err) return callback(err);

        const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
        callback(null, { movies, totalPages, currentPage });
    });
}

module.exports = { getMovies, createMovie, updateMovie, deleteMovie, searchMovie };
