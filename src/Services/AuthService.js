const authDao = require('../DAO/AuthDAO.js');
const logger = require('../util/logger.js');

module.exports = {
    register: (userInfo, callback) => {
        authDao.register(userInfo, (err, user) => {
            if (err) {
                logger.error('Error during registration:', err);
                return callback(err);
            }
            callback(null, user);
        });
    },

    login: (credentials, callback) => {
        authDao.login(credentials, (err, user) => {
            if (err) {
                logger.error('Error during login:', err);
                return callback(err);
            }
            callback(null, user);
        });
    }
};
