const express = require("express")
const router = express.Router()

const stockController = require("../controllers/stockController")

router.post("/stock", stockController.addStock)
router.get("/stock", stockController.getStock)
router.get("/low-stock", stockController.lowStock)
router.put("/restock", stockController.restock)

module.exports = router