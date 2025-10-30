const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.get("/register", authController.getRegister);
router.get("/login", authController.getLogin);

// Proses form register & login
router.post("/register", authController.register);
router.post("/login", authController.login);

// Logout
router.get("/logout", authController.logout);

module.exports = router;
