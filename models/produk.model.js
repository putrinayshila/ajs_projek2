
const db = require("../config/db")

// Mengambil semua produk
exports.getAllProduk = (callback) => {
    const sql = "SELECT * FROM produk"
    db.query(sql, callback)
}

// Mengambil produk berdasarkan ID
exports.getProdukByID = (produkID, callback) => {
    const sql = "SELECT * FROM produk WHERE produkID = ?"
    db.query(sql, [produkID], callback)
}

// Menambahkan produk
exports.createProduk = (data, callback) => {
    const sql = "INSERT INTO produk SET ?"
    db.query(sql, data, callback)
}

// Mengubah produk
exports.updateProduk = (produkID, data, callback) => {
    const sql = "UPDATE produk SET ? WHERE produkID = ?"
    db.query(sql, [data, produkID], callback)
}

// Menghapus produk
exports.deleteProduk = (produkID, callback) => {
    const sql = "DELETE FROM produk WHERE produkID = ?"
    db.query(sql, [produkID], callback)
}
