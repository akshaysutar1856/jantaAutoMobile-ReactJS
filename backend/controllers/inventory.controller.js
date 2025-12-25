const Inventory = require("../models/inventory.model");

// Create and Save a new Product
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  const inventory = new Inventory({
    name: req.body.name,
    sku: req.body.sku,
    description: req.body.description,
    category: req.body.category,
    vendor: req.body.vendor,
    price: req.body.price,
    quantity: req.body.quantity,
    compatibleModels: req.body.compatibleModels,
    imageUrl: req.body.imageUrl,
  });

  inventory
    .save(inventory)
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the Inventory.",
      });
    });
};

// Retrieve all Products from the database (with optional search by title)
exports.findAll = (req, res) => {
  const title = req.query.title;
  var condition = title
    ? { name: { $regex: new RegExp(title), $options: "i" } }
    : {};

  Inventory.find(condition)
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving inventory.",
      });
    });
};

// Find a single Product with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Inventory.findById(id)
    .then((data) => {
      if (!data)
        res.status(404).send({ message: "Not found Inventory with id " + id });
      else res.send(data);
    })
    .catch((err) => {
      res
        .status(500)
        .send({ message: "Error retrieving Inventory with id=" + id });
    });
};

// Update a Product by the id in the request
exports.update = (req, res) => {
  if (!req.body) {
    return res.status(400).send({
      message: "Data to update can not be empty!",
    });
  }

  const id = req.params.id;

  Inventory.findByIdAndUpdate(id, req.body, { useFindAndModify: false })
    .then((data) => {
      if (!data) {
        res.status(404).send({
          message: `Cannot update Inventory with id=${id}. Maybe Inventory was not found!`,
        });
      } else res.send({ message: "Inventory was updated successfully." });
    })
    .catch((err) => {
      res.status(500).send({
        message: "Error updating Inventory with id=" + id,
      });
    });
};

// Delete a Product with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Inventory.findByIdAndDelete(id)
    .then((data) => {
      if (!data) {
        res.status(404).send({
          message: `Cannot delete Inventory with id=${id}. Maybe Inventory was not found!`,
        });
      } else {
        res.send({
          message: "Inventory was deleted successfully!",
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Could not delete Inventory with id=" + id,
      });
    });
};
