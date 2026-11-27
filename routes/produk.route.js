const express = require("express")
const app = express.Router()

const produkController = require("../controllers/produk.controller")
const authorize = require("../middleware/authorize")
const IsAdmin = require("../middleware/IsAdmin")

// Menampilkan semua produk
app.get("/", produkController.getAllProduk)

// Menampilkan produk berdasarkan ID
app.get("/:id", produkController.getProdukByID)

// Menambahkan produk (khusus admin)
app.post("/", authorize, IsAdmin, produkController.addProduk)

// Mengubah produk (khusus admin)
app.put("/:id", authorize, IsAdmin, produkController.updateProduk)

// Menghapus produk (khusus admin)
app.delete("/:id", authorize, IsAdmin, produkController.deleteProduk)

module.exports = app