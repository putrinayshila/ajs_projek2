
/** middleware khusus pelanggan */
const IsUser = (req, res, next) => {
    if (req.user.role !== "user") {
        return res.status(403).json({
            success: false,
            message: "Akses ditolak! Khusus pelanggan."
        })
    }

    next()
}

module.exports = IsUser
