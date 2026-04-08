import Dashboard from "./pages/Dashboard"
import ProductList from "./components/ProductList"
import StockList from "./components/StockList"
import OrdersList from "./components/OrdersList"

function App(){

return(

<div>
<h1 className="text-4xl font-bold text-blue-500">
Inventory Dashboard
</h1>
<Dashboard/>

<hr/>

<ProductList/>

<hr/>

<StockList/>

<hr/>

<OrdersList/>

</div>

)

}

export default App