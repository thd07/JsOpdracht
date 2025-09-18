const connection = require("../DbConnection/DbConnection.js");
// const AdminConnection = require("../DbConnection/DbConnection.js"); om te gebruiken indien ik dom ben

// functie die films ophaalt
function getFilms(limit, offset, callback) {
    const sql = `
    SELECT SQL_CALC_FOUND_ROWS *
    FROM film
    WHERE isActive = TRUE
    ORDER BY film_id ASC
    LIMIT ? OFFSET ?`;
    connection.query(sql, [limit, offset], (err, results) => {
        if (err) return callback(err);
        connection.query('SELECT FOUND_ROWS() AS total', (err2, countResults) => {
            if (err2) return callback(err2);
            const totalCount = countResults[0].total;
            callback(null, results, totalCount);
        });
    });
}


function addFilm(title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, callback) {
    const sql = 'INSERT INTO `film` (`title`, `description`, `release_year`, `language_id`, `rental_duration`, `rental_rate`, `length`, `replacement_cost`, `rating`, `special_features`, `last_update`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
    const values = [title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update];
    connection.query(sql, values, (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
}

function updateFilm(film_id, title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, callback) {
    const sql = 'UPDATE `film` SET `title` = ?, `description` = ?, `release_year` = ?, `language_id` = ?, `rental_duration` = ?, `rental_rate` = ?, `length` = ?, `replacement_cost` = ?, `rating` = ?, `special_features` = ?, `last_update` = ? WHERE `film_id` = ?';
    const values = [title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, film_id];
    connection.query(sql, values, (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
}
function deleteFilm(film_id, callback) {
    const sql = 'UPDATE film SET isActive = FALSE WHERE film_id = ?;';
    const values = [film_id];
    connection.query(sql, values, (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
}
function searchMovie(limit, offset, searchTerm, callback) {
    const sql = `
        SELECT SQL_CALC_FOUND_ROWS *
        FROM film
        WHERE (LOWER(title) LIKE ? OR LOWER(description) LIKE ?)
        AND isActive = TRUE
        ORDER BY film_id ASC
        LIMIT ? OFFSET ?`;
    const likeTerm = `%${searchTerm.toLowerCase()}%`;
    connection.query(sql, [likeTerm, likeTerm, limit, offset], (err, results) => {
        if (err) return callback(err);
        connection.query('SELECT FOUND_ROWS() AS total', (err2, countResults) => {
            if (err2) return callback(err2);
            const totalCount = countResults[0].total;
            callback(null, results, totalCount);
        });
    });
}

function getOldFilms(limit, offset, callback) {
    const sql = `
    SELECT SQL_CALC_FOUND_ROWS *
    FROM film
    WHERE isActive = FALSE
    ORDER BY film_id ASC
    LIMIT ? OFFSET ?`;
    connection.query(sql, [limit, offset], (err, results) => {
        if (err) return callback(err);
        connection.query('SELECT FOUND_ROWS() AS total', (err2, countResults) => {
            if (err2) return callback(err2);
            const totalCount = countResults[0].total;
            callback(null, results, totalCount);
        });
    });

}



module.exports = { addFilm, getFilms, updateFilm, deleteFilm, searchMovie, getOldFilms };
