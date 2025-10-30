const Buku = require("../models/bukuModel");
const path = require("path");
const fs = require("fs");

const bukuController = {
  getDaftarBuku: async (req, res) => {
    try {
      const bukuList = await Buku.find();
      res.render("daftarBuku", { bukuList });
    } catch (error) {
      console.error(error);
      res.status(500).send("Gagal memuat daftar buku");
    }
  },

  getTambahBuku: (req, res) => {
    try {
      res.render("formTambahBuku");
    } catch (error) {
      console.error("Error fetching books:", error);
      res.status(500).send("Internal Server Error");
    }
  },

  tambahBuku: async (req, res) => {
    try {
      const { judul, pengarang, penerbit, stok } = req.body;
      const fotoPath = req.file ? req.file.filename : null;
      const buku = new Buku({
        foto: fotoPath,
        judul: judul,
        pengarang: pengarang,
        penerbit: penerbit,
        stok: stok,
      });
      await buku.save();
      res.redirect("/buku");
    } catch (error) {
      console.error("Error adding book:", error);
      res.status(500).send("Internal Server Error");
    }
  },

  getEditBuku: async (req, res) => {
    try {
      const bukuId = req.params.id;
      const buku = await Buku.findById(bukuId);
      res.render("formEditBuku", { buku });
    } catch (error) {
      console.error("Error fetching book:", error);
      res.status(500).send("Internal Server Error");
    }
  },

  editBuku: async (req, res) => {
    try {
      const bukuId = req.params.id;
      const { judul, pengarang, penerbit, stok } = req.body;
      const fotoPath = req.file ? req.file.filename : null;

      const buku = await Buku.findById(bukuId);
      if (!buku) {
        return res.status(404).send("Buku tidak ditemukan");
      }

      if (fotoPath && buku.foto) {
        const oldImagePath = path.join(__dirname, "../public/image", buku.foto);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }

      buku.judul = judul || buku.judul;
      buku.pengarang = pengarang || buku.pengarang;
      buku.penerbit = penerbit || buku.penerbit;
      buku.stok = stok || buku.stok;
      buku.foto = fotoPath || buku.foto;

      await buku.save();
      res.redirect("/buku");
    } catch (error) {
      console.error("Error updating book:", error);
      res.status(500).send("Internal Server Error");
    }
  },

  deleteBuku: async (req, res) => {
    try {
        const bukuId = req.params.id;
        const buku = await Buku.findById(bukuId);

        if (!buku) {
            return res.status(404).send("Buku tidak di temukan");
        }

        if (buku.foto) {
            const imagePath = path.join(__dirname, '../public/image', buku.foto);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await Buku.findByIdAndDelete(bukuId);

        res.redirect('/buku');
    } catch (error) {
        console.error("Error deleting book:", error);
        res.status(500).send("Internal Server Error");
    }
  },

  getDaftarBukuPengguna: async (req, res) => {
  try {
    // Ambil semua buku dengan stok > 0
    const bukuList = await Buku.find({ stok: { $gt: 0 } });

    // Kirim data ke EJS
    res.render('daftarBukuPengguna', { bukuList });
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).send("Internal Server Error");
  }
}

};
module.exports = bukuController;
