const MovieService = require('../Services/MovieService');

const ITEMS_PER_PAGE = 15;

function getAllMovies(req, res, next) {
    const page = parseInt(req.query.page, 10) || 1;
    const offset = (page - 1) * ITEMS_PER_PAGE;

    MovieService.getMoviesPaginated(ITEMS_PER_PAGE, offset, (err, movies, totalCount) => {
        if (err) return next(err);

        const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

        res.render('movies', {
            title: 'Movies',
            films: movies,
            currentPage: page,
            totalPages,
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
function updateMovie(req, res, next) {
    const { film_id, title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features } = req.body;
    MovieService.updateMovie(film_id, title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, (err, result) => {
        if (err) return next(err);
        res.redirect('/movies');
    });
}

function MakeOrUpdateMovie(req, res, next) {
    if (req.body == "new") {
    }
    else { }
}


module.exports = { getAllMovies, makeMovie, updateMovie };
