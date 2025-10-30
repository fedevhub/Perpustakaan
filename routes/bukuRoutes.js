const express = require("express");
const router = express.Router();
const bukuController = require("../controllers/bukuController");
const checkSession = require("../middleware/checkSession");
const uploadImage = require("../middleware/uploadImage");
const checkRole = require("../middleware/checkRole");

// hanya bisa diakses jika sudah login
router.get("/", checkSession, checkRole("admin"), bukuController.getDaftarBuku);
router.get("/pengguna", checkSession, checkRole("pengguna"), bukuController.getDaftarBukuPengguna);

router.get("/tambah", checkSession, checkRole("admin"), bukuController.getTambahBuku);
router.post("/tambah", checkSession, checkRole("admin"), uploadImage.single("foto"), bukuController.tambahBuku);
router.get("/edit/:id", checkSession, checkRole("admin"), bukuController.getEditBuku);

router.post("/edit/:id", checkSession, checkRole("admin"), uploadImage.single("foto"), bukuController.editBuku);

router.get("/delete/:id", checkSession, checkRole("admin"), bukuController.deleteBuku);

module.exports = router;
