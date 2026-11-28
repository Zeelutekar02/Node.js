const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    
    Username :{
        type : String,
        required : [true, "Please Enter Your Username"]
    },
    Email :{
        type : String,
        required : [true, "Please Enter Your Email"]
    },
    Password :{
        type : String,
        required : [true, "Please Enter Your Password"]
    },
    Profile :{
        type : String,
        required : [true, "Please Enter Your Profile-IMAGE"]
    }
});

module.exports = mongoose.model('Project1UserAPI', userSchema)
