// function LogIn(){
//     return(
//         <>
//          <h1 align="center">Please Logout</h1>
//         </>
//     );
// };

// function LogOut(){
//     return(
//         <>
//          <h1 align="center">Please Login</h1>
//         </>
//     );
// };

function Comp7(){
    let myCss={
     backgroundColor: "navy",
     color:"white",
     textalign:"cenetr",
     lineHeight:"70px",
     boxShadow:"0 5px 8px"
    };
     let isLoggedIn=true
     let arr=["Sachin", "Rahul","Virat"]


    

    return(
        <>
         <h1 style={myCss} align="center">Componenet 7</h1>
         {arr.length >0 && arr.map((ele)=><p>{ele}</p>)}

         {isLoggedIn ? <button>Logout</button>:<button>Login</button>}
         {isLoggedIn?<h1>Welcome user</h1>:<h1>please login</h1>}
         
        </>
    )
}
export default Comp7;