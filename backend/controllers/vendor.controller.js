const Vendor = require("../models/vendor.model");

// Create and Save a new Vendor
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  const vendor = new Vendor({
    name: req.body.name,
    contactPerson: req.body.contactPerson,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
    balance: req.body.balance,
    status: req.body.status,
  });

  vendor
    .save(vendor)
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the Vendor.",
      });
    });
};

// Retrieve all Vendors
exports.findAll = (req, res) => {
  Vendor.find()
    .sort({ createdAt: -1 })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving vendors.",
      });
    });
};

// Update a Vendor
exports.update = (req, res) => {
  if (!req.body) {
    return res.status(400).send({
      message: "Data to update can not be empty!",
    });
  }

  const id = req.params.id;

  Vendor.findByIdAndUpdate(id, req.body, { useFindAndModify: false })
    .then((data) => {
      if (!data) {
        res.status(404).send({
          message: `Cannot update Vendor with id=${id}. Maybe Vendor was not found!`,
        });
      } else res.send({ message: "Vendor was updated successfully." });
    })
    .catch((err) => {
      res.status(500).send({
        message: "Error updating Vendor with id=" + id,
      });
    });
};

// Delete a Vendor
exports.delete = (req, res) => {
  const id = req.params.id;

  Vendor.findByIdAndDelete(id)
    .then((data) => {
      if (!data) {
        res.status(404).send({
          message: `Cannot delete Vendor with id=${id}. Maybe Vendor was not found!`,
        });
      } else {
        res.send({ message: "Vendor was deleted successfully!" });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Could not delete Vendor with id=" + id,
      });
    });
};
