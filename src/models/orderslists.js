const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ordersListSchema = new Schema({
    email: {
        type: String,
        required: true
    },
    orders: [
        {
            noOfPieces: { type: Number, required: true },
            totalAmount: { type: Number, required: true },
            date: { type: Date, default: Date.now },
            status: { type: String, required: true }
        }
    ]
});

module.exports = mongoose.model('OrdersList', ordersListSchema);