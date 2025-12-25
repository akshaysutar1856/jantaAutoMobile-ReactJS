const express = require("express");
const router = express.Router();
const customers = require("../controllers/customer.controller.js");

router.post("/", customers.create);
router.get("/", customers.findAll);
router.put("/:id", customers.update);
router.delete("/:id", customers.delete);

module.exports = router;
