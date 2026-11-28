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
    password : String,
});

module.exports = mongoose.model('DemoUser', userSchema);