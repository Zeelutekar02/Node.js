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
    gender : {
        type : String,
        required : [true, "Please Enter Your Gender"]
    },
    email : {
        type : String,
        required : [true, "Please Enter Your Email"]
    },
    course : {
        type : String,
        required : [true, "Please Enter Your Course"]
    },
    password : {
        type : String,
        required : [true, "Please Enter Your Password"]
    },
    profile : {
        type : String,
        required : [true, "Please Enter Your Profile-IMAGE"]
    },
});

module.exports = mongoose.model('MulterUser', userSchema);