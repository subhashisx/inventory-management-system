const pool = require("../db/db")

// Add Product
exports.addProduct = async (req,res)=>{
  const {name,category,price} = req.body

  const result = await pool.query(
    "INSERT INTO products(name,category,price) VALUES($1,$2,$3) RETURNING *",
    [name,category,price]
  )

  res.json(result.rows[0])
}

// Get All Products
exports.getProducts = async (req,res)=>{
  const result = await pool.query("SELECT * FROM products")
  res.json(result.rows)
}

// Delete Product
exports.deleteProduct = async (req,res)=>{
  const id = req.params.id

  await pool.query("DELETE FROM products WHERE id=$1",[id])

  res.json({message:"Product deleted"})
}