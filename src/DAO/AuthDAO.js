const connection = require('../DbConnection/DbConnection.js');

module.exports = {
    register: (userInfo, callback) => {
        const sql = 'INSERT INTO staff (first_name, last_name, address_id, email, store_id, active, username, password) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
        userInfo.address_id = 1;
        userInfo.store_id = 1;
        userInfo.active = true
        const values = [userInfo.first_name, userInfo.last_name, userInfo.address_id, userInfo.email, userInfo.store_id, userInfo.active, userInfo.username, userInfo.password];


        connection.query(sql, values, (err, results) => {
            if (err) return callback(err);
            // Return the inserted user info (without password)
            const insertedUser = {
                id: results.insertId,
                first_name: userInfo.first_name,
                last_name: userInfo.last_name,
                email: userInfo.email,
                username: userInfo.username
            };
            callback(null, insertedUser);
        });
    },

    login: (credentials, callback) => {
        const sql = 'SELECT email, username FROM staff WHERE username = ? AND password = ?';

        const values = [credentials.username, credentials.password];

        connection.query(sql, values, (err, results) => {
            if (err) return callback(err);
            if (results.length === 0) {
                return callback(new Error('Invalid username or password'));
            }
            callback(null, results[0]);
        });
    }
};
