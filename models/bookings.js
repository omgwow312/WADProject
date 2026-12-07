const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema({
    Status: String,
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    concert:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "concerts"
    },
    Seat: String,

});

module.exports = mongoose.model('bookings',bookingSchema);
