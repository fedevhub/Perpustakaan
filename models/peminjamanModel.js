const mongoose = require("mongoose");

const peminjamanSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    buku_id: {
        type: String,
        required: true
    },
    nama_buku: {
        type: String,
        required: true
    },
    tgl_pinjam: {
        type: Date,
        required: true
    },
    tgl_kembali: {
        type: Date,
        default: null // 🔹 tidak wajib diisi saat pertama pinjam
    },
    status: {
        type: String,
        enum: ['dipinjam', 'dikembalikan'],
        default: 'dipinjam' // 🔹 otomatis "dipinjam" saat awal
    }
});

module.exports = mongoose.model("Peminjaman", peminjamanSchema);
