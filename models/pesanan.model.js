
const db = require("../config/db")

exports.getAllPesanan = (callback) => {
    const sql = "SELECT * FROM pesanan"
    db.query(sql, callback)
}

exports.getPesananByID = (pesananID, callback) => {
    const sql = "SELECT * FROM pesanan WHERE pesananID = ?"
    db.query(sql, [pesananID], callback)
}

exports.getMyPesanan = (userID, callback) => {
    const sql = "SELECT * FROM pesanan WHERE userID = ?"
    db.query(sql, [userID], callback)
}

exports.createPesanan = (data, callback) => {
    const sql = "INSERT INTO pesanan SET ?"
    db.query(sql, data, callback)
}

exports.updatePesanan = (pesananID, data, callback) => {
    const sql = "UPDATE pesanan SET ? WHERE pesananID = ?"
    db.query(sql, [data, pesananID], callback)
}

exports.deletePesanan = (pesananID, callback) => {
    const sql = "DELETE FROM pesanan WHERE pesananID = ?"
    db.query(sql, [pesananID], callback)
}
