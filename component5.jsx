function AdminDashboard(){
    return(
        <>
        <h1 align="center">Admin Dashboard</h1>
        </>
    );
}
function ManagerDashboard(){
    return(
        <>
        <h1 align="center">Manager Dashboard</h1>
        </>
    );
}
function Dashboard(){
    return(
        <>
        <h1 align="center">Dashboard</h1>
        </>
    );
}

function Comp5(){
    let myCss={
     backgroundColor: "navy",
     color:"white",
     textalign:"cenetr",
     lineHeight:"70px",
     boxShadow:"0 5px 8px"
    };
    let user="Admin"
    let dashboard
    if(user == "Admin")
        dashboard =<AdminDashboard/>;
    elseif(user == "Manager")
        dashboard =<ManagerDashboard/>;
    elseif(user =="User")
        dashboard =<UserDashboard/>

 

    return(
        <>
         <h1 style={myCss} align="center">Componenet 6</h1>
         {dashboard}
        </>
    )
}
export default Comp5;