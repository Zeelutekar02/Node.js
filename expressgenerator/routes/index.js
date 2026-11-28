var express = require('express');
var router = express.Router();

const DC = require('../controller/demo');

router.get('/', DC.viewPage);

module.exports = router;