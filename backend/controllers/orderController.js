const pool = require("../db/db")

// Create Order
exports.createOrder = async (req,res)=>{
  const {product_id,size,quantity,total_price} = req.body

  try{

    await pool.query("BEGIN")

    const stockCheck = await pool.query(
      "SELECT quantity FROM stock WHERE product_id=$1 AND size=$2 FOR UPDATE",
      [product_id,size]
    )

    if(stockCheck.rows.length === 0){
      throw new Error("Stock not found")
    }

    const available = stockCheck.rows[0].quantity

    if(available < quantity){
      throw new Error("Not enough stock")
    }

    await pool.query(
      "UPDATE stock SET quantity = quantity - $1 WHERE product_id=$2 AND size=$3",
      [quantity,product_id,size]
    )

    const order = await pool.query(
      "INSERT INTO orders(product_id,size,quantity,total_price) VALUES($1,$2,$3,$4) RETURNING *",
      [product_id,size,quantity,total_price]
    )

    await pool.query("COMMIT")

    res.json(order.rows[0])

  }catch(err){

    await pool.query("ROLLBACK")
    res.status(500).send(err.message)

  }
}

// Get Orders
exports.getOrders = async (req,res)=>{
  const result = await pool.query(`
    SELECT orders.*, products.name
    FROM orders
    JOIN products ON orders.product_id = products.id
  `)

  res.json(result.rows)
}