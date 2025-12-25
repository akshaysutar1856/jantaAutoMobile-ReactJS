const Order = require("../models/order.model");

// Create and Save a new Order
exports.create = (req, res) => {
  const order = new Order({
    customer: req.body.customer,
    product: req.body.product,
    amount: req.body.amount,
    status: req.body.status,
  });

  order
    .save(order)
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Order.",
      });
    });
};

// Retrieve all Orders
exports.findAll = (req, res) => {
  Order.find()
    .sort({ createdAt: -1 })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving orders.",
      });
    });
};
