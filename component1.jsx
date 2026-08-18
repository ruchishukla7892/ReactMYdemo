import { useContext } from "react"
import { GlobalContext } from "./Contexts/AppContext"

 function Comp1(){
   const {userName,age}= useContext(GlobalContext)
    return(
        <>
        <h1 align="center">component 1 {userName}</h1>
        </>
    )
 }export default Comp1;