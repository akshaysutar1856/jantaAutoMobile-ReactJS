const express = require("express");
const router = express.Router();
const vendors = require("../controllers/vendor.controller.js");

router.post("/", vendors.create);
router.get("/", vendors.findAll);
router.put("/:id", vendors.update);
router.delete("/:id", vendors.delete);

module.exports = router;
