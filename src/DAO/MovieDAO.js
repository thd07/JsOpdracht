const connection = require("../DbConnection/DbConnection.js");
// const AddminConnection = require("../DbConnection/DbConnection.js"); om te gebruiken indien ik dom ben

// functie die films ophaalt
function getFilms(callback) {
    connection.query('select * from `film` order by `film_id` desc LIMIT 10', (err, results) => {
        if (err) return callback(err);
        callback(null, results);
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
    const sql = 'DELETE FROM `film` WHERE `film_id` = ?';
    const values = [film_id];
    connection.query(sql, values, (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
}


module.exports = { addFilm, getFilms, updateFilm, deleteFilm };
