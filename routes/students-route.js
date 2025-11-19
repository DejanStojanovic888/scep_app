const express = require("express");
const router = express.Router();
const StudentsController = require("../controllers/StudentsController");

// ovde ide samo '/' 1 44 00
router.get("/", StudentsController.index);

module.exports = router;
