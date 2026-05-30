console.log("ROUTE FILE LOADED");
const express = require("express");
const { registerUser, logoutUser } = require("../controllers/auth.controller");
const { loginUser } = require("../controllers/auth.controller");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

module.exports = router;
