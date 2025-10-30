const Peminjaman = require("../models/peminjamanModel");
const Buku = require("../models/bukuModel");

const peminjamanController = {
  // 🔹 Fungsi untuk menambah peminjaman buku
  peminjamanBuku: async (req, res) => {
    try {
      const buku_id = req.params.id;
      console.log("🟢 ID Buku:", buku_id); // log buat debug

      const buku = await Buku.findById(buku_id).select("judul stok");
      console.log("📚 Buku ditemukan:", buku);

      if (!buku) {
        return res.status(404).send("Buku tidak ditemukan");
      }

      // Cek stok buku
      if (buku.stok <= 0) {
        return res.status(400).send("Stok buku habis");
      }

      // Pastikan user login
      if (!req.session.user || !req.session.user.id) {
        console.log("❌ Session user kosong:", req.session.user);
        return res.status(401).send("Silakan login terlebih dahulu");
      }

      // Simpan data peminjaman
      const peminjaman = new Peminjaman({
        user_id: req.session.user.id,
        buku_id: buku_id,
        nama_buku: buku.judul,
        tgl_pinjam: new Date(),
        status: "dipinjam",
      });

      await peminjaman.save();
      console.log("✅ Peminjaman disimpan:", peminjaman);

      // Kurangi stok buku dan simpan
      buku.stok -= 1;
      await buku.save();
      console.log("📉 Stok buku dikurangi:", buku.stok);

      res.redirect("/buku");
    } catch (error) {
      console.error("💥 Error adding peminjaman:", error);
      res.status(500).send("Terjadi kesalahan pada server");
    }
  },

  // 🔹 Fungsi untuk menampilkan daftar peminjaman
  getDaftarPeminjaman: async (req, res) => {
    try {
      const peminjaman = await Peminjaman.find()
        .populate("user_id", "nama") // ambil nama dari user
        .populate("buku_id", "judul"); // ambil judul buku

      // Fungsi format tanggal
      const formatDate = (date) =>
        new Date(date).toLocaleDateString("id-ID", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });

      // Format hasil untuk EJS
      const formattedPeminjaman = peminjaman.map((p) => ({
        ...p.toObject(),
        tgl_pinjam: formatDate(p.tgl_pinjam),
        tgl_kembali: p.tgl_kembali
          ? formatDate(p.tgl_kembali)
          : "Belum dikembalikan",
      }));

      res.render("daftarPeminjaman", { peminjaman: formattedPeminjaman });
    } catch (error) {
      console.error("💥 Error fetching peminjaman:", error);
      res.status(500).send("Terjadi kesalahan pada server");
    }
  },

  getDaftarPeminjamanPribadi: async (req, res) => {
    try {
      const userId = req.session.user.id; 

      if (!userId) {
        return res.redirect("/auth/login");
      }

      const peminjaman = await Peminjaman.find({ user_id: userId }).populate(
        "user_id",
        "nama"
      );

      const formatDate = (date) => {
        return new Date(date).toLocaleDateString("id-ID", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      };

      const formattedPeminjaman = peminjaman.map((p) => ({
        ...p.toObject(),
        tgl_pinjam: formatDate(p.tgl_pinjam),
        tgl_kembali: p.tgl_kembali
          ? formatDate(p.tgl_kembali)
          : "Belum dikembalikan",
      }));

      res.render("daftarPeminjamanPribadi", {
        peminjaman: formattedPeminjaman,
      });
    } catch (error) {
      console.error("Error fetching peminjaman:", error);
      res.status(500).send("Internal Server Error");
    }
  },

  kembalikanBuku: async (req, res) => {
    try {
      const peminjamanId = req.params.id;

      // Pastikan ID valid
      if (!peminjamanId) {
        return res.status(400).send("ID peminjaman tidak ditemukan");
      }

      // Cari data peminjaman
      const peminjaman = await Peminjaman.findById(peminjamanId);
      if (!peminjaman) {
        return res.status(404).send("Data peminjaman tidak ditemukan");
      }

      // Update status dan tanggal kembali
      peminjaman.tgl_kembali = new Date();
      peminjaman.status = "dikembalikan";
      await peminjaman.save();

      // Update stok buku
      const buku = await Buku.findById(peminjaman.buku_id);
      if (buku) {
        buku.stok = (buku.stok || 0) + 1; // antisipasi jika stok null
        await buku.save();
      } else {
        console.warn(`Buku dengan ID ${peminjaman.buku_id} tidak ditemukan`);
      }

      // Redirect kembali ke daftar peminjaman pribadi
      res.redirect("/peminjaman/pribadi");
    } catch (error) {
      console.error("Error updating peminjaman:", error);
      res.status(500).send("Internal Server Error");
    }
  },
};

module.exports = peminjamanController;
