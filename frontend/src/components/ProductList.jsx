import { useEffect, useState } from "react"
import axios from "axios"

function ProductList(){

const [products,setProducts] = useState([])

useEffect(()=>{

axios.get("http://localhost:5000/api/products")
.then(res => setProducts(res.data))

},[])

return(

<div>

<h2>Products</h2>

{products.map(p =>(

<div key={p.id}>
{p.name} | {p.category} | ₹{p.price}
</div>

))}

</div>

)

}

export default ProductList