const MovieService = require('../Services/MovieService');

function getAllMovies(req, res, next) {
    MovieService.getMovies((err, movies) => {
        if (err) return next(err);
        res.render('movies', { title: 'Movies', films: movies });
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
