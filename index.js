
/** load library express */
const express = require('express')

/** load library cors */
const cors = require('cors')

/** load environment */
require('dotenv').config()

/** load database */
const db = require('./config/db.js')

/** load produk route */
const produkRoute = require('./routes/produk.route.js')

/** load pesanan route */
const pesananRoute = require('./routes/pesanan.route.js')

/** load auth route */
const authRoute = require('./routes/auth.route.js')

/** initiate express */
const app = express()

/** set port */
const PORT = process.env.PORT || 5000

/** allow request */
app.use(cors())
app.use(express.json())

/** allow access to uploaded photos */
app.use('/uploads', express.static('uploads'))

/** use produk route */
app.use('/produk', produkRoute)

/** use pesanan route */
app.use('/pesanan', (req, res, next) => {
    console.log("ROUTE PESANAN TERPANGGIL")
    next()
}, pesananRoute)

/** use auth route */
app.use('/auth', authRoute)

/** create home route */
app.get('/', (req, res) => {
    res.send('API Backend Adji Jati Sulthan Berjalan!')
})

/** run server */
app.listen(PORT, () => {
    console.log(`Server running di http://localhost:${PORT}`)
})
