const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ordersListSchema = new Schema({
    userId: {
        type : mongoose.Schema.Types.ObjectId,
        required: true
    },
    orders: [
        {
            noOfPieces: { type: Number, required: true },
            totalAmount: { type: Number, required: true },
            date: { type: Date, default: Date.now },
            status: { type: String, required: true ,default:"order placed"},
            // default status order placed,cleaning ,packed, out for delivery, delivered
            typeOfOrder : { type: Number, required: true }
        }
    ]
});


ordersListSchema.methods.verification = function(orderslist) {
    //verify whether all the fields are filled or not
    for (let order of orderslist.orders) {
        if (!order.noOfPieces || !order.totalAmount || !order.typeOfOrder) {
            return false;
        }
    }
    return true;
}
module.exports = mongoose.model('OrdersList', ordersListSchema);