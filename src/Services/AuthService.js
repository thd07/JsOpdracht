const logger = require('../Utils/Logger.js');
const authDao = require('../DAO/AuthDAO.js');

module.exports =
{
    login(credentials, callback) {
        authDao.findUserByCredentials(credentials, (err, user) => {
            if (err) {
                logger.error('Error during login:', err);
                return callback(err);
            }

        }
        )
    }
}