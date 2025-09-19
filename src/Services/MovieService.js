const dao = require('../DAO/MovieDAO');
const ITEMS_PER_PAGE = 50;

function buildPages(currentPage, totalPages, edgeCount = 2, aroundCount = 2) {
    const pages = [];
    pages.push(1);

    if (currentPage - aroundCount > edgeCount + 2) pages.push('...');
    const start = Math.max(2, currentPage - aroundCount);
    const end = Math.min(totalPages - 1, currentPage + aroundCount);
    for (let i = start; i <= end; i++) pages.push(i);

    if (currentPage + aroundCount < totalPages - edgeCount - 1) pages.push('...');
    if (totalPages > 1) pages.push(totalPages);

    return pages;
}

function getMovies(page, callback) {
    const currentPage = parseInt(page, 10) || 1;
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;

    dao.getFilms(ITEMS_PER_PAGE, offset, (err, movies, totalCount) => {
        if (err) return callback(err);

        const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
        const pages = buildPages(currentPage, totalPages);

        callback(null, { movies, totalPages, currentPage, pages });
    });
}



function createMovie(title, description, release_year, length, rating, special_features, callback) {
    const language_id = 1;
    const rental_duration = 3;
    const rental_rate = 4.99;
    const replacement_cost = 19.99;
    const last_update = new Date();
    const type = "create"
    film_id = null;
    dao.manageFilms(film_id, title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, type, callback);
}

function updateMovie(film_id, title, description, release_year, language_id,
    rental_duration, rental_rate, length, replacement_cost,
    rating, special_features, callback) {

    const last_update = new Date();
    const type = "update"
    dao.manageFilms(film_id, title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, type, callback);

}

function deleteMovie(film_id, callback) {
    const type = "delete"
    title = null;
    description = null;
    release_year = null;
    language_id = null;
    rental_duration = null;
    rental_rate = null;
    length = null;
    replacement_cost = null;
    rating = null;
    special_features = null;
    last_update = null;
    dao.manageFilms(film_id, title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, type, callback);

}

function searchMovie(searchterm, page, filters, callback) {
    const currentPage = parseInt(page, 10) || 1;
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;

    dao.searchMovie(
        ITEMS_PER_PAGE,
        offset,
        searchterm,
        filters,
        (err, movies, totalCount) => {
            if (err) return callback(err);

            const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
            const edgeCount = 5;
            const pages = [];
            for (let i = 1; i <= Math.min(edgeCount, totalPages); i++) pages.push(i);
            if (totalPages > 2 * edgeCount) pages.push('...');
            for (let i = Math.max(totalPages - edgeCount + 1, edgeCount + 1); i <= totalPages; i++)
                pages.push(i);

            callback(null, { movies, totalPages, currentPage, pages });
        }
    );
}

module.exports = { getMovies, createMovie, updateMovie, deleteMovie, searchMovie };
