 import { useState } from "react";
 function Comp15(){
    const[productsData, setProductsData]=useState([])
    const[isLoading, setIsLoading]=useState(false);
    
    function loadProducts(){
        setIsLoading(true);
        setTimeout(()=>{
    setProductsData([
    {proId:1012,proName:"imac",proPrice:899,proQty:5},
    {proId:1122,proName:"MacBook",proPrice:1199,proQty:2},
    {proId:3012,proName:"iPad",proPrice:699,proQty:10},
    {proId:2012,proName:"EarPods",proPrice:599,proQty:25},
    {proId:1412,proName:"Charger",proPrice:199,proQty:50}
]);
setIsLoading(false);
        },3000)
    }
    return(
        <>
        <h1 align="Center">Component 15</h1>
         {isLoading ? <button>Loading</button>: 
        <button onClick={loadProducts} disabled={isLoading}>load product</button>}
       {isLoading &&<span className="spinner-border"></span>}
         <div className="container">
            {productsData.length>0 &&(
          <table className="table table-bordred">
            <thead className="table-dark">
                <tr>
                    <th>Product Id</th>
                    <th>Product Name</th>
                    <th>Product Price</th>
                    <th>Product Quantity</th>
                </tr>
                
            </thead>
            <tbody>
            {productsData.map((product)=>(
                <tr>
                    <td>{product.proId}</td>
                    <td>{product.proName}</td>
                    <td>{product.proPrice}</td>
                    <td>{product.proQty}</td>
                </tr>

            ))}
            </tbody>
          </table>
)}


         </div>
        </>
    );
 }export default Comp15;