 import { useState } from "react";
 function Comp16(){
    const [formData, setFormdata]=useState({});
    function inputHandler(event){
        setFormdata({...formData,[event.target.name]: event.target.value});
        // console.log(formData);
    }
    function formHandler(event){
        event.preventDefault();
        console.log(formData);
        // ApI calling
    }
     
    return(
        <>
        <h1 align="Center">Component 16</h1>
        <form onSubmit={(event)=>formHandler(event)}>
        <table className="table table-bordered w-50 mx-auto">
            <tbody>
                <tr>
                    <td>User name</td>
                    <td>
                        <input 
                        type="text"
                         name="unm" 
                         onChange={(event)=>inputHandler(event)}
                         />
                    </td>
                </tr>
                <tr>
                    <td>password</td>
                    <td>
                        <input 
                        type="password"
                         name="pwd" 
                         onChange={(event)=>inputHandler(event)}
                         />
                    </td>
                </tr>
                <tr>
                    <td>Email</td>
                    <td>
                        <input 
                        type="email"
                         name="email" 
                         onChange={(event)=>inputHandler(event)}
                         />
                    </td>
                </tr>
                <tr>
                    <td colSpan={2} align="center">
                        <button type="submit">submit</button>

                    </td>
                </tr>
            </tbody>
        </table>
        </form>
          
             
        </>
    );
 }export default Comp16;