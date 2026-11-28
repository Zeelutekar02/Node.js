const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    StudentName :{
        type : String,
        required : [true, "Please Enter Student-Name"]
    },
    Profile :{
        type : String,
        required : [true, "Please Enter Your Profile-IMAGE"]
    }
});

module.exports = mongoose.model('Project2StudentAPI', userSchema)