const express = require("express");
const router = express.Router();
const { signup, login, createFirstAdmin } = require("../controllers/auth");

router.post("/signup", signup);
router.post("/login", login);
router.post("/admin", createFirstAdmin);

module.exports = router;
