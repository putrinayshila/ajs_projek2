
/** load library jsonwebtoken */
const jwt = require("jsonwebtoken")

/** middleware untuk memeriksa token */
const authorize = (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "Token tidak ditemukan. Silakan login terlebih dahulu."
        })
    }

    const token = authHeader.split(" ")[1]

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Format token tidak valid."
        })
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({
                success: false,
                message: "Token tidak valid atau sudah kedaluwarsa."
            })
        }

        req.user = decoded
        next()
    })
}

module.exports = authorize
