
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")

// Register buyer
exports.register = (req, res) => {
    const { nama, email, password } = req.body

    if (!nama || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Nama, email, dan password wajib diisi"
        })
    }

    userModel.findByEmail(email, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

        if (result.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Email sudah terdaftar"
            })
        }

        userModel.createUser(
            { nama, email, password },
            (err, result) => {
                if (err) {
                    return res.status(500).json({
                        success: false,
                        message: err.message
                    })
                }

                res.status(201).json({
                    success: true,
                    message: "Registrasi buyer berhasil",
                    data: {
                        userID: result.insertId,
                        nama,
                        email,
                        role: "user"
                    }
                })
            }
        )
    })
}

// Login admin dan buyer
exports.login = (req, res) => {
    const { email, password } = req.body

    userModel.loginUser(email, password, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

        if (result.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Email atau password salah"
            })
        }

        const user = result[0]

        const token = jwt.sign(
            {
                userID: user.userID,
                nama: user.nama,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        res.json({
            success: true,
            message: "Login berhasil",
            data: {
                userID: user.userID,
                nama: user.nama,
                email: user.email,
                role: user.role,
                token
            }
        })
    })
}
