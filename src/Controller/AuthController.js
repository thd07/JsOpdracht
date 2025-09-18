const logger = require('../util/logger.js');
const AuthService = require('../Services/AuthService.js');

const TAG = "[AuthController]";

module.exports = {
    // Handles GET /login
    login: (req, res) => {
        res.render('auth', { title: 'Login' });
    },

    register: (req, res) => {
        res.render('auth', { title: 'Register' });
    },


    postLogin: (req, res, next) => {
        logger.debug(`${TAG} postLogin`);
        AuthService.login(req.body, (err, user) => {
            if (err) {
                logger.error(`${TAG} login error:`, err);
                return res.render('auth', { title: 'Login', error: 'Invalid username or password' });
            }

            req.session.user = user;
            return res.render('index', { user });
        });
    },

    postRegister: (req, res, next) => {
        logger.debug(`${TAG} postRegister`);
        AuthService.register(req.body, (err, user) => {
            if (err) {
                logger.error(`${TAG} registration error:`, err);
                return res.render('auth', { title: 'Register', error: 'Registration failed. Try again.' });
            }

            req.session.user = user;
            return res.render('index', { user });
        });
    },


    logout: (req, res) => {
        // Destroy the session
        req.session.destroy(err => {
            if (err) {
                // If an error occurs, redirect to home or show an error page
                console.error('Error destroying session during logout:', err);
                return res.redirect('/');
            }

            // Clear the session cookie
            res.clearCookie('sessionId'); // Make sure 'sessionId' matches the name in your session middleware

            // Redirect to login page
            return res.redirect('/auth/login');
        });
    }
};
