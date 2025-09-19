const MovieService = require('../Services/MovieService');


function getAllMovies(req, res, next) {
    const page = req.query.page || 1;
    MovieService.getMovies(page, (err, data) => {
        if (err) return next(err);
        const { movies, totalPages, currentPage, pages } = data;
        res.render('movies', {
            title: 'Movies',
            films: movies,
            totalPages,
            currentPage,
            pages
        });
    });
}


function makeMovie(req, res, next) {
    const { title, description, release_year, length, rating, special_features } = req.body;
    MovieService.createMovie(title, description, release_year, length, rating, special_features, (err, result) => {
        if (err) return next(err);
        res.redirect('/movies');
    });
}
function toNumber(value, defaultValue = null) {
    const num = Number(value);
    return isNaN(num) ? defaultValue : num;
}

function updateMovie(req, res, next) {
    const {
        film_id,
        title = '',
        description = '',
        release_year,
        language_id,
        rental_duration,
        rental_rate,
        length,
        replacement_cost,
        rating = null,
        special_features = null,
    } = req.body;

    const id = toNumber(film_id);
    if (!id) return next(new Error('Invalid film_id'));

    MovieService.updateMovie(
        id,
        title,
        description,
        toNumber(release_year),
        toNumber(language_id),
        toNumber(rental_duration),
        toNumber(rental_rate),
        toNumber(length),
        toNumber(replacement_cost),
        rating,
        special_features,
        (err, result) => {
            if (err) return next(err);
            res.redirect('/movies');
        }
    );
}

function deleteMovie(req, res, next) {
    const film_id = req.params.id;
    MovieService.deleteMovie(film_id, (err, result) => {
        if (err) return next(err)
        res.redirect('/movies')
    });
}
function searchMovie(req, res, next) {
    const page = req.query.page || 1;
    const searchterm = req.query.search || '';
    const { rating, isActive, specialFeatures, rentalRate } = req.query;

    MovieService.searchMovie(
        searchterm,
        page,
        { rating, isActive, specialFeatures, rentalRate },
        (err, data) => {
            if (err) return next(err);
            const { movies, totalPages, currentPage, pages } = data;
            res.render('movies', {
                title: 'Movies',
                films: movies,
                totalPages,
                currentPage,
                pages
            });
        }
    );
}



module.exports = { getAllMovies, makeMovie, updateMovie, deleteMovie, searchMovie };
