const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({

    StudentName :{
        type : mongoose.Schema.ObjectId,
        ref : 'Project2StudentAPI',
        required : [true, "Please Enter StudentName"]
    },
    Subject1 :{
        type : Number,
        required : [true, "Kindly Enter The Marks For Subject-1"]
    },
    Subject2 :{
        type  : Number,
        required : [true, "Kindly Enter The Marks For Subject-2"]
    },
    Subject3 :{
        type : Number,
        required : [true, "Kindly Enter The Marks For Subject-3"]
    }
});

module.exports = mongoose.model('Project3StudentMarksAPI', userSchema)