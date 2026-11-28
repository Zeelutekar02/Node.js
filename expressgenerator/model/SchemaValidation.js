const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, "Please Enter Your Name"]
    },
    age : {
        type : String,
        required : [true, "Please Enter Your Age"]
    },
    email :String,
});

const Schema = mongoose.model('Schema', userSchema)

module.exports = Schema;