 
function Comp8(){
    const productDetails=[
{proId:1012 ,proName:"iMac" , proPrice:899,proQty:5},
{proId:1013 ,proName:"MacBook" , proPrice:1199,proQty:2},
{proId:3012 ,proName:"ipad" , proPrice:699,proQty:10},
{proId:1018 ,proName:"earPods" , proPrice:599, proQty:25},
{proId:4512 ,proName:"charger" , proPrice:199,proQty:50},
];
 

    

    return(
        <>
         <h1  align="center">Componenet 8</h1>
         <div className="container">
            {productDetails.length>0 &&(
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
            {productDetails.map((product)=>(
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
    )
}
export default Comp8;