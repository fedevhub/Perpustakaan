const express = require("express");
const router = express.Router();
const generateLaporanController = require("../controllers/generateLaporanController");
const checkSession = require("../middleware/checkSession");
const checkRole = require("../middleware/checkRole");

// ✅ Route PDF admin
router.get(
  "/pdf",
  checkSession,
  checkRole("admin"),
  generateLaporanController.getDaftarPeminjamanPDF
);

module.exports = router;
