const express = require('express');
const {loggin}= require('../controllers/authController');
const router = express.Router();

router.post('/auth/login', loggin);

module.exports = router;