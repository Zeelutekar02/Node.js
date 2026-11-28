const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name : String,
    age : Number,
    gender : String,
    course : String,
    email : String,
    phoneNo : String
});

const APIUSER = mongoose.model('APIUSER', userSchema)

module.exports = APIUSER;