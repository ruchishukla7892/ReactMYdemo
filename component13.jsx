import { useParams } from "react-router-dom"

 function Showdetails(){
 const {id}=useParams();
    return(
        <>
        <h1 align="center">hello world</h1>
        {id}
        </>
    )
 }export default Showdetails;