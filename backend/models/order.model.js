const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    customer: String,
    product: String,
    amount: Number,
    status: String, // Completed, Processing, Pending
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
