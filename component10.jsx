 import React from "react";
  function MyCard({product}){
    return(<>
    <div className="card">
      <div className="card-header">{product.proName}</div>
        <div className="card-body"></div>
        <p className="alert alert-info">
        Product Id: {product.proId}<br />
        Product Price: {product.proPrice}<br />
        Product Quantity: {product.proQty}<br />
        </p>
        <div className="card-footer">
          <button className="btn btn-info btn-block">Add to Cart</button>
        </div>

    </div>
    </>);

    
  }

function Comp10() {
   let myCss={
        backgroundColor:"navy",
        color:"skyblue",
        textAlign:"center",
        lineHeight:"70px",
        boxShadow:"0px 0px 10px 5px skyblue",
        fontSize: "x-large"
    };
  const productdetails = [
    {proId:1012,proName:"imac",proPrice:899,proQty:5},
    {proId:1122,proName:"MacBook",proPrice:1199,proQty:2},
    {proId:3012,proName:"iPad",proPrice:699,proQty:10},
    {proId:2012,proName:"EarPods",proPrice:599,proQty:25},
    {proId:1412,proName:"Charger",proPrice:199,proQty:50}
];
  
  return (<>
  
      <h1 align="center">Component 10</h1>
      <div className="container">
        {productdetails.length>0 &&(
        <div className="row">
          {productdetails.map((product)=>(
            <div className=" col-lg-3 col-md-4 col-sm-6 ">
              <MyCard product={product}/>
            </div>
          ))
 }
        
      </div>
        )}
      </div>
    </>
  
  );
}

export default Comp10