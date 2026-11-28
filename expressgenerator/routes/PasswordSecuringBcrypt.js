const express = require('express');
const router = express.Router();

const DC = require('../controller/PasswordSecuringBcrypt')

router.get('/', DC.viewPage)

router.post('/createData', DC.dataCreate)

router.delete('/deleteData/:id', DC.deleteData)

router.patch('/editData/:id', DC.updateData)

module.exports = router;