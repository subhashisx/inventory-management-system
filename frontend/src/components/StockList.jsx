import { useEffect, useState } from "react"
import axios from "axios"

function StockList(){

const [stock,setStock] = useState([])

useEffect(()=>{

axios.get("http://localhost:5000/api/stock")
.then(res => setStock(res.data))

},[])

return(

<div>

<h2>Stock</h2>

{stock.map((s,i)=>(

<div key={i}>
{s.name} | Size: {s.size} | Qty: {s.quantity}
</div>

))}

</div>

)

}

export default StockList