const express = require('express')
const router = express.Router();

// const multer = require('multer')

// const crypto = require('crypto')

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, './public/images')
//   },
//   filename: function (req, file, cb) {
//     crypto.randomBytes(16, function (err, raw) {
//       if (err) return cb(err)
//       cb(null, file.fieldname + '-' + raw.toString('hex'))
//     })
//   }
// })

// const upload = multer({ storage : storage})

const DC = require('../controller/Project3StudentMarksAPI');

router.get('/', DC.viewPage)

// router.post('/createData', upload.single('Profile', DC.dataCreate))

router.post('/createData', DC.dataCreate)

router.delete('/deleteData/:id', DC.deleteData)

router.patch('/editData/:id', DC.updateData)

module.exports = router;