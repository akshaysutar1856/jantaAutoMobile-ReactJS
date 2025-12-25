const mongoose = require("mongoose");

const InventorySchema = new mongoose.Schema(
  {
    name: String,
    sku: String,
    description: String,
    category: String,
    vendor: String,
    price: Number,
    quantity: Number,
    compatibleModels: [String],
    imageUrl: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inventory", InventorySchema);
