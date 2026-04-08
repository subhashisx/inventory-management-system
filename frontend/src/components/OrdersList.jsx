import { useEffect, useState } from "react"
import axios from "axios"

function OrdersList(){

const [orders,setOrders] = useState([])

useEffect(()=>{

axios.get("http://localhost:5000/api/orders")
.then(res => setOrders(res.data))

},[])

return(

<div>

<h2>Orders</h2>

{orders.map(o =>(

<div key={o.id}>
{o.name} | Size: {o.size} | Qty: {o.quantity}
</div>

))}

</div>

)

}

export default OrdersList