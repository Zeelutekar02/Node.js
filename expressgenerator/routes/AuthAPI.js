const express = require('express');
const router = express.Router();

const DC = require('../controller/AuthAPI');

router.post('/loginUser', DC.loginUser);

module.exports = router;
