
const express = require("express")
const app = express.Router()

const pesananController = require("../controllers/pesanan.controller")
const authorize = require("../middleware/authorize")
const IsAdmin = require("../middleware/IsAdmin")
const IsUser = require("../middleware/IsUser")
const upload = require("../middleware/upload")

app.get("/", authorize, IsAdmin, pesananController.getAllPesanan)

app.get("/saya", authorize, IsUser, pesananController.getMyPesanan)

app.get("/:id", authorize, IsAdmin, pesananController.getPesananByID)

app.post("/", authorize, IsUser, upload.single("buktiDP"), pesananController.addPesanan)

app.put("/:id", authorize, IsAdmin, pesananController.updatePesanan)

app.delete("/:id", authorize, IsAdmin, pesananController.deletePesanan)

module.exports = app
