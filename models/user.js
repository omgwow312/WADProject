const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username: String,
    Email: String,
    Country: String,
    password: String,
    accountType: String,
    token: String,
});

module.exports = mongoose.model('users', userSchema);
