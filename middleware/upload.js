
const multer = require("multer")
const path = require("path")
const fs = require("fs")

const folder = path.join(__dirname, "../uploads")

if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true })
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, folder)
    },

    filename: (req, file, cb) => {
        const namaFile = Date.now() + path.extname(file.originalname)
        cb(null, namaFile)
    }
})

const fileFilter = (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/jpg"]

    if (allowed.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error("File harus berupa JPG atau PNG"))
    }
}

module.exports = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
})
