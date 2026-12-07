const mongoose = require('mongoose');

const PaymentHistorySchema = mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    booking:[{
        type:mongoose.Schema.Types.ObjectId,
        ref: "bookings"
    }],
    TotalPrice: Number

});

module.exports = mongoose.model('PaymentHistory',PaymentHistorySchema);
