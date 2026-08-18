 import { useEffect, useState } from "react";
  function Comp18(){
    const userName="Rahul";
    // props drilling 
  return(
    <>
    <h1 align="center">component 18</h1>
    <CompA userName={userName}/>

    </>
  );
  function CompA({userName}){
     
  return(
    <>
    <h1 align="center">component A</h1>
    <CompB userName={userName}/>
    </>
  );
  
 } 
  function CompB({userName}){
     
  return(
    <>
    <h1 align="center">component B</h1>
    <CompC userName={userName}/>
    </>
  );
  
 } 
  function CompC({userName}){
     
  return(
    <>
    <h1 align="center">component C</h1>
    <CompD userName={userName}/>


    </>
  );
  
 } 
  function CompD({userName}){
     
  return(
    <>
    <h1 align="center">component D</h1>
    {userName}
    </>
  );
  
 }
}export default Comp18;