/** middleware khusus admin */
const IsAdmin = (req, res, next) => {

    /** cek role user dari token */
    console.log("ROLE TERBACA:", JSON.stringify(req.user.role))

    if (req.user.role.trim() !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Akses ditolak! Khusus admin."
        })
    }

    next()
}

/** export middleware */
module.exports = IsAdmin