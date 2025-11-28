const express = require('express');
const router = express.Router();
const { register, login, currentUser } = require('../contollers/userController');
const { validateTokenHandler } = require('../middleware/validateTokenHandler');

router.post('/register', register);
router.post('/login',login);
router.get('/current',validateTokenHandler, currentUser);

module.exports = router;