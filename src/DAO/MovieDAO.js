const connection = require("../DbConnection/DbConnection.js");


// functie die films ophaalt
function getFilms(callback) {
    connection.query('select * from `film` order by `film_id` desc LIMIT 10', (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
}
function addFilm(title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, callback) {
    const sql = 'INSERT INTO `film` (`title`, `description`, `release_year`, `language_id`, `rental_duration`, `rental_rate`, `length`, `replacement_cost`, `rating`, `special_features`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
    const values = [title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features];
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
    const sql = 'DELETE FROM `film` WHERE `film_id` = ?';
    const values = [film_id];
    connection.query(sql, values, (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
}

module.exports = { addFilm };
module.exports = { getFilms };
module.exports = { updateFilm };
module.exports = { deleteFilm };