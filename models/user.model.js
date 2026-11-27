
const db = require("../config/db")

// Mengambil data user berdasarkan email
exports.findByEmail = (email, callback) => {
    const sql = "SELECT * FROM users WHERE email = ?"

    db.query(sql, [email], callback)
}

// Menambahkan akun buyer
exports.createUser = (data, callback) => {
    const sql = `
        INSERT INTO users (nama, email, password, role)
        VALUES (?, ?, ?, 'user')
    `

    db.query(
        sql,
        [data.nama, data.email, data.password],
        callback
    )
}

// Mengambil data user untuk login
exports.loginUser = (email, password, callback) => {
    const sql = `
        SELECT * FROM users
        WHERE email = ? AND password = ?
    `

    db.query(sql, [email, password], callback)
}
