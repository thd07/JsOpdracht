const express = require('express');
const router = express.Router();
const AuthController = require('../Controller/AuthController.js');


router.get('/login', AuthController.login);
router.get('/register', AuthController.register);



// Handle login form submission
router.post('/login', AuthController.postLogin);

// Handle registration form submission
router.post('/register', AuthController.postRegister);

router.post('/logout', AuthController.logout);

module.exports = router;
