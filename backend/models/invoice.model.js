const mongoose = require("mongoose");

const InvoiceSchema = new mongoose.Schema(
  {
    invoiceNo: String,
    date: Date,
    customerName: String,
    items: [
      {
        name: String,
        qty: Number,
        rate: Number,
        discount: Number,
        tax: Number,
        taxAmt: Number,
        total: Number,
      },
    ],
    subtotal: Number,
    totalTax: Number,
    adjustment: Number,
    grandTotal: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Invoice", InvoiceSchema);
