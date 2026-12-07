const mongoose = require('mongoose');

const seatSchema = mongoose.Schema({
    concert: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "concerts"
    },
    Seat: String,
    Status: String,

});

module.exports = mongoose.model('seatselections',seatSchema);
