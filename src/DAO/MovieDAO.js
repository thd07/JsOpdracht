const logger = require('../util/logger.js');
const connection = require("../DbConnection/DbConnection.js");
const { log } = require('winston');

// functie die films ophaalt
function getFilms(limit, offset, callback) {
    const sql = `
    SELECT SQL_CALC_FOUND_ROWS 
           f.*,
           COUNT(i.inventory_id) AS stock
    FROM film f
    LEFT JOIN inventory i ON f.film_id = i.film_id
    WHERE f.isActive = TRUE
    GROUP BY f.film_id
    ORDER BY f.film_id ASC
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


function manageFilms(film_id, title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, type, callback) {
    let sql = '';
    let values = [];

    switch (type) {
        case 'delete':
            logger.debug('delete called');
            sql = 'UPDATE film SET isActive = FALSE WHERE film_id = ?';
            values = [film_id];
            break;
        case 'create':
            logger.debug('create called');
            sql = `
                INSERT INTO film 
                (title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;
            values = [title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update];
            break;
        case 'update':
            logger.debug('update called');
            sql = `
                UPDATE film
                SET title=?, description=?, release_year=?, language_id=?, rental_duration=?, rental_rate=?, length=?, replacement_cost=?, rating=?, special_features=?, last_update=?
                WHERE film_id=?
            `;
            values = [title, description, release_year, language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update, film_id];
            break;
        default:
            logger.debug('default called, error occurred');
            return callback(new Error("Invalid type passed to manageFilms"));
    }


    connection.query(sql, values, (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
}


function searchMovie(limit, offset, searchTerm, filters = {}, callback) {
    let sql = `
        SELECT SQL_CALC_FOUND_ROWS f.*, COUNT(i.inventory_id) AS stock
        FROM film f
        LEFT JOIN inventory i ON f.film_id = i.film_id
        WHERE (LOWER(f.title) LIKE ? 
            OR LOWER(f.description) LIKE ? 
            OR LOWER(f.film_id) LIKE ?)`;

    const params = [
        `%${searchTerm.toLowerCase()}%`,
        `%${searchTerm.toLowerCase()}%`,
        `%${searchTerm.toLowerCase()}%`
    ];

    // ✅ If no filters provided or isActive not specified, force active movies
    const hasFilters =
        filters.rating ||
        filters.specialFeatures ||
        filters.rentalRate ||
        filters.isActive !== undefined;

    if (!hasFilters || filters.isActive === undefined) {
        sql += ` AND f.isActive = 1`;
    }

    // ✅ Apply filters when present
    if (filters.rating) {
        sql += ` AND f.rating = ?`;
        params.push(filters.rating);
    }

    if (filters.isActive !== undefined) {
        sql += ` AND f.isActive = ?`;
        params.push(filters.isActive === 'true' ? 1 : 0);
    }

    if (filters.specialFeatures) {
        sql += ` AND f.special_features LIKE ?`;
        params.push(`%${filters.specialFeatures}%`);
    }

    if (filters.rentalRate) {
        sql += ` AND f.rental_rate <= ?`;
        params.push(Number(filters.rentalRate));
    }

    sql += ` GROUP BY f.film_id ORDER BY f.film_id ASC LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    connection.query(sql, params, (err, results) => {
        if (err) return callback(err);
        connection.query('SELECT FOUND_ROWS() AS total', (err2, countResults) => {
            if (err2) return callback(err2);
            callback(null, results, countResults[0].total);
        });
    });
}





module.exports = { getFilms, searchMovie, manageFilms };
