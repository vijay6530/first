import { useState } from "react";

function Products(){
    const [products,setProducts]=useState([{name:"mobile",price:5690},{name:"vijju",price:7000}
    ])
    return(<div>
        {products.map((value,index)=><div key={index}>
            <h2>{value.name}</h2>
            <h2>{value.price}</h2>
            </div>
            )
            }

    </div>);
}
export default Products;