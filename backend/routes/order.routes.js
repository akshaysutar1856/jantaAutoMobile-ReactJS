const express = require("express");
const router = express.Router();
const orders = require("../controllers/order.controller.js");

router.post("/", orders.create);
router.get("/", orders.findAll);

module.exports = router;
