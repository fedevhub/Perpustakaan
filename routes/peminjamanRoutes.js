const express = require("express");
const router = express.Router();
const peminjamanController = require("../controllers/peminjamanController");
const checkSession = require("../middleware/checkSession");
const checkRole = require("../middleware/checkRole");

router.post(
  "/pinjam/:id",
  checkSession,
  checkRole(), // ← tanpa isi (boleh siapa pun yang login)
  peminjamanController.peminjamanBuku
);
// Pengguna 📚
router.get(
  "/pinjam/:id",
  checkSession,
  checkRole("pengguna"),
  peminjamanController.peminjamanBuku
);
router.get(
  "/pribadi",
  checkSession,
  checkRole("pengguna"),
  peminjamanController.getDaftarPeminjamanPribadi
);
router.get(
  "/kembalikan/:id",
  checkSession,
  checkRole("pengguna"),
  peminjamanController.kembalikanBuku
);

// Admin 🛠️
router.get(
  "/",
  checkSession,
  checkRole("admin"),
  peminjamanController.getDaftarPeminjaman
);

module.exports = router;
