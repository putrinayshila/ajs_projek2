
const pesananModel = require("../models/pesanan.model")
const produkModel = require("../models/produk.model")
const fs = require("fs")

// Mengambil semua pesanan (Admin)
exports.getAllPesanan = (req, res) => {
    pesananModel.getAllPesanan((err, result) => {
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

// Mengambil pesanan berdasarkan ID (Admin)
exports.getPesananByID = (req, res) => {
    pesananModel.getPesananByID(req.params.id, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Pesanan tidak ditemukan"
            })
        }

        res.json({
            success: true,
            data: result[0]
        })
    })
}

// Mengambil pesanan milik buyer
exports.getMyPesanan = (req, res) => {
    pesananModel.getMyPesanan(req.user.userID, (err, result) => {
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

// Menambahkan pesanan + DP + bukti foto
exports.addPesanan = (req, res) => {
    const { produkID, jumlah, dp } = req.body
    const userID = req.user.userID

    if (!produkID || !jumlah || dp === undefined) {
        if (req.file) fs.unlink(req.file.path, () => {})

        return res.status(400).json({
            success: false,
            message: "produkID, jumlah, dan dp wajib diisi"
        })
    }

    if (!Number.isInteger(Number(jumlah)) || Number(jumlah) <= 0) {
        if (req.file) fs.unlink(req.file.path, () => {})

        return res.status(400).json({
            success: false,
            message: "Jumlah pesanan harus lebih dari 0"
        })
    }

    produkModel.getProdukByID(produkID, (err, result) => {
        if (err) {
            if (req.file) fs.unlink(req.file.path, () => {})

            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

        if (result.length === 0) {
            if (req.file) fs.unlink(req.file.path, () => {})

            return res.status(404).json({
                success: false,
                message: "Produk tidak ditemukan"
            })
        }

        const produk = result[0]
        const totalHarga = produk.harga * Number(jumlah)
        const minimalDP = Math.ceil(totalHarga * 0.45)
        const nominalDP = Number(dp)

        if (!Number.isInteger(nominalDP) ||
            nominalDP < minimalDP ||
            nominalDP > totalHarga) {

            if (req.file) fs.unlink(req.file.path, () => {})

            return res.status(400).json({
                success: false,
                message: `DP harus minimal Rp${minimalDP} dan tidak melebihi total harga Rp${totalHarga}`
            })
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Bukti foto DP wajib diunggah"
            })
        }

        const data = {
            userID,
            produkID,
            jumlah: Number(jumlah),
            totalHarga,
            dp: nominalDP,
            buktiDP: req.file.filename,
            status: "Menunggu Konfirmasi"
        }

        pesananModel.createPesanan(data, (err, result) => {
            if (err) {
                fs.unlink(req.file.path, () => {})

                return res.status(500).json({
                    success: false,
                    message: err.message
                })
            }

            res.status(201).json({
                success: true,
                message: "Pesanan berhasil dibuat",
                data: {
                    pesananID: result.insertId,
                    ...data,
                    sisaPembayaran: totalHarga - nominalDP
                }
            })
        })
    })
}

// Mengubah pesanan (Admin)
exports.updatePesanan = (req, res) => {
    pesananModel.updatePesanan(
        req.params.id,
        req.body,
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                })
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Pesanan tidak ditemukan"
                })
            }

            res.json({
                success: true,
                message: "Pesanan berhasil diperbarui"
            })
        }
    )
}

// Menghapus pesanan (Admin)
exports.deletePesanan = (req, res) => {
    pesananModel.deletePesanan(req.params.id, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Pesanan tidak ditemukan"
            })
        }

        res.json({
            success: true,
            message: "Pesanan berhasil dihapus"
        })
    })
}
