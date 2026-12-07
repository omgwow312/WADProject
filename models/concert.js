const mongoose = require('mongoose');

const concertSchema = mongoose.Schema({
    concertname: String,
    concertdescription: String,
    DateTime: {
        date: String,
        time: String,
    },
    Ticketsleft: Number,
    Venue: String,
    Price: Number,
    Organizer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users"
        },
    promotedprice: Number,

});

module.exports = mongoose.model('concerts',concertSchema);
