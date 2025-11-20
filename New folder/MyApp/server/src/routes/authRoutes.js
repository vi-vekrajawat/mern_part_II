const express = require('express');
const { postRegister, postLogin, postLogout } = require('../controllers/authController');

const router = express.Router();

router.post('/register', postRegister);
router.post('/login', postLogin);
router.post('/logout', postLogout);

module.exports = router;

