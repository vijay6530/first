import { useState } from "react";

function ProductInfo(){
    const[product,setProduct]=useState({name:"vijay",price:500000})

return (<div>
    <h2>{product.name}</h2>
    <h2>{product.price}</h2>
    <button onClick={()=>setProduct({...product,price:7888})}>change price</button> */
</div>)
}
export default ProductInfo;