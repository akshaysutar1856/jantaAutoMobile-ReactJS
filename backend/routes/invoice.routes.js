const express = require("express");
const router = express.Router();
const invoices = require("../controllers/invoice.controller.js");

router.post("/", invoices.create);
router.get("/", invoices.findAll);

module.exports = router;
