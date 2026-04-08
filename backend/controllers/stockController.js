const pool = require("../db/db")

// Add Stock
exports.addStock = async (req,res)=>{
  const {product_id,size,quantity} = req.body

  await pool.query(
    "INSERT INTO stock(product_id,size,quantity) VALUES($1,$2,$3)",
    [product_id,size,quantity]
  )

  res.json({message:"Stock updated"})
}

// Get Stock
exports.getStock = async (req,res)=>{
  const result = await pool.query(`
    SELECT products.name, stock.size, stock.quantity
    FROM stock
    JOIN products ON stock.product_id = products.id
  `)

  res.json(result.rows)
}

// Low Stock
exports.lowStock = async (req,res)=>{
  const result = await pool.query(`
    SELECT products.name, stock.size, stock.quantity
    FROM stock
    JOIN products ON stock.product_id = products.id
    WHERE stock.quantity < 3
  `)

  res.json(result.rows)
}

// Restock
exports.restock = async (req,res)=>{
  const {product_id,size,quantity} = req.body

  const result = await pool.query(`
    UPDATE stock
    SET quantity = quantity + $1
    WHERE product_id=$2 AND size=$3
    RETURNING *
  `,[quantity,product_id,size])

  res.json(result.rows)
}