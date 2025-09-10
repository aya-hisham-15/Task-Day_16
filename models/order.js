const mongoose = require('mongoose');

const order = new mongoose.Schema({
    email: {
        type : String,
        required: true
    },
    productId: {
        type : String,
        quantity : Number 
    },
    status: {
        type : String,
        enum: ["pending", "completed", "delivered"], 
        default: "pending"
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    review: {
    stars: { type: Number, min: 1, max: 5 },
    description: String,
    createdAt: { type: Date }
  }
})

const Orders = mongoose.model("Orders", order);
module.exports = { Orders };