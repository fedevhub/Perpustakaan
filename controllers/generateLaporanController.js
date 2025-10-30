const pdf = require("pdf-creator-node");
const fs = require("fs");
const path = require("path");
const Peminjaman = require("../models/peminjamanModel");

const generateLaporanController = {
  getDaftarPeminjamanPDF: async (req, res) => {
    try {
      // Ambil data peminjaman dan populate user
      const peminjaman = await Peminjaman.find()
        .populate("user_id", "nama"); // pastikan ada field nama di User

      // Format tanggal
      const formatDate = (date) => {
        return new Date(date).toLocaleDateString("id-ID", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      };

      // Mapping data untuk template
      const formattedPeminjaman = peminjaman.map((p, index) => ({
        index: index + 1,
        nama: p.user_id?.nama || "-",   // nama peminjam
        buku: p.nama_buku || "-",       // nama buku
        tgl_pinjam: formatDate(p.tgl_pinjam),
        tgl_kembali: p.tgl_kembali ? formatDate(p.tgl_kembali) : "Belum dikembalikan",
        status: p.status,
      }));

      // Baca template HTML
      const html = fs.readFileSync(
        path.join(__dirname, "../template/templatePeminjamanPDF.html"),
        "utf-8"
      );

      // Pastikan folder output ada
      const outputDir = path.join(__dirname, "../output");
      if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

      // Konfigurasi PDF
      const document = {
        html,
        data: { peminjaman: formattedPeminjaman },
        path: path.join(outputDir, "daftar_peminjaman.pdf"),
      };

      await pdf.create(document, {});
      res.download(path.join(outputDir, "daftar_peminjaman.pdf"));
    } catch (error) {
      console.error("Error generating PDF:", error);
      res.status(500).send("Gagal membuat PDF");
    }
  },
};

module.exports = generateLaporanController;
