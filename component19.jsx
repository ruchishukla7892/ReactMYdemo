 // context implimenting
  //1- Create contex
  // 2-provide contex(with value)
  // 3- Use context(consume context)
 import { createContext, useContext, useEffect, useState } from "react";
//  first step
 const MyContext=createContext()
  function Comp19(){
    const userName="Rahul";
    const age=56
    
  return(
    <>
    <h1 align="center">component 19</h1>

    {/* second step provide a context withvalue */}
    <MyContext.Provider value={{userName,age}}>
      <CompA/> 
    </MyContext.Provider>
   
    </>
  );
}
  function CompA( ){
     
  return(
    <>
    <h1 align="center">component A</h1>
    <CompB/>
    </>
  );
  
 } 
  function CompB(){
     
  return(
    <>
    <h1 align="center">component B</h1>
    <CompC/>
    </>
  );
  
 } 
  function CompC(){
     
  return(
    <>
    <h1 align="center">component C</h1>
    <CompD/>


    </>
  );
  
 } 
  function CompD(){
    const {userName,age}=useContext(MyContext);
     
  return(
    <>
    <h1 align="center">component D</h1>
    {userName}
     
    
    </>
  );
  
 }

export default Comp19;