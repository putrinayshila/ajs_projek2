
const produkModel = require("../models/produk.model")

// Menampilkan semua produk
exports.getAllProduk = (req, res) => {
    produkModel.getAllProduk((err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

        res.json({
            success: true,
            data: result
        })
    })
}

// Menampilkan produk berdasarkan ID
exports.getProdukByID = (req, res) => {
    produkModel.getProdukByID(req.params.id, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Produk tidak ditemukan"
            })
        }

        res.json({
            success: true,
            data: result[0]
        })
    })
}

// Menambahkan produk
exports.addProduk = (req, res) => {
    produkModel.createProduk(req.body, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

        res.status(201).json({
            success: true,
            message: "Produk berhasil ditambahkan",
            data: result
        })
    })
}

// Mengubah produk
exports.updateProduk = (req, res) => {
    produkModel.updateProduk(
        req.params.id,
        req.body,
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                })
            }

            res.json({
                success: true,
                message: "Produk berhasil diperbarui"
            })
        }
    )
}

// Menghapus produk
exports.deleteProduk = (req, res) => {
    produkModel.deleteProduk(req.params.id, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

        res.json({
            success: true,
            message: "Produk berhasil dihapus"
        })
    })
}
