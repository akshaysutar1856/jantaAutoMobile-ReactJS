const Invoice = require("../models/invoice.model");
const Inventory = require("../models/inventory.model");

// Create and Save a new Invoice
exports.create = async (req, res) => {
  try {
    const invoice = new Invoice(req.body);
    const savedInvoice = await invoice.save();

    // Update Inventory Stocks
    for (const item of req.body.items) {
      if (item.name) {
        const product = await Inventory.findOne({ name: item.name });
        if (product) {
          product.quantity = Math.max(0, product.quantity - item.qty);
          await product.save();
        }
      }
    }

    res.send(savedInvoice);
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while creating the Invoice.",
    });
  }
};

// Retrieve all Invoices
exports.findAll = (req, res) => {
  Invoice.find()
    .sort({ createdAt: -1 })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving invoices.",
      });
    });
};
