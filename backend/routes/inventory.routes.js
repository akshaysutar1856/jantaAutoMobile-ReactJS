const express = require("express");
const router = express.Router();
const inventory = require("../controllers/inventory.controller.js");

router.post("/", inventory.create);
router.get("/", inventory.findAll);
router.get("/:id", inventory.findOne);
router.put("/:id", inventory.update);
router.delete("/:id", inventory.delete);

module.exports = router;
