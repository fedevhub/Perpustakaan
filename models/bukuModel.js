const mongoose = require("mongoose");

const bukuSchema = new mongoose.Schema({
    foto: {
        type: String,
        required: true
    },
    judul: {
        type: String,
        required: true
    },
    pengarang: {
        type: String,
        required: true
    },
    penerbit: {
        type: String,
        required: true
    },
    stok: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model("Buku", bukuSchema);