const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

const USER = mongoose.model('USER', userSchema);

module.exports = USER;