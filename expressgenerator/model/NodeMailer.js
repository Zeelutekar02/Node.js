
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    user_name: {
        type: String,
        required: [true, "Please Enter UserName"]
    },
    email: {
        type: String,
        required: [true, "Please Enter Email"]
    },
    password: String,
    profile: String,
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
});

module.exports = mongoose.model('NodeMailer', userSchema);
