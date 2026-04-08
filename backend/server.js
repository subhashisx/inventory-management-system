const express = require("express")
const cors = require("cors")

const productRoutes = require("./routes/productRoutes")
const stockRoutes = require("./routes/stockRoutes")
const orderRoutes = require("./routes/orderRoutes")

const app = express()

app.use(cors())
app.use(express.json())

// routes
app.use("/api", productRoutes)
app.use("/api", stockRoutes)
app.use("/api", orderRoutes)

// home route
app.get("/", (req,res)=>{
  res.send("Inventory API running")
})

app.listen(5000, ()=>{
  console.log("Server running on port 5000")
})