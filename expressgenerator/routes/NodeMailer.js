const express = require('express')
const router = express.Router();

const DC = require('../controller/NodeMailer')

router.get('/', DC.viewpage)

router.post('/createData', DC.createData)

router.delete('/deleteData/:id', DC.deleteData)

router.patch('/editData/:id', DC.updateData)

module.exports = router;