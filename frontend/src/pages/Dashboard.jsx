import { useEffect, useState } from "react"
import axios from "axios"

function Dashboard(){

const [products,setProducts] = useState([])
const [orders,setOrders] = useState([])

useEffect(()=>{

axios.get("http://localhost:5000/api/products")
.then(res => setProducts(res.data))

axios.get("http://localhost:5000/api/orders")
.then(res => setOrders(res.data))

},[])

return(

<div>

<h1>Inventory Dashboard</h1>

<h2>Total Products: {products.length}</h2>
<h2>Total Orders: {orders.length}</h2>

</div>

)

}

export default Dashboard