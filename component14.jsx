 import { useState } from "react";

function Comp14()
{
    // let count = 0

    let [count , setCount] = useState(0);
    let [userName , setuserName] = useState("");
    let [age , setage] = useState(18);
    console.log(count);
    
    function btnClick() {
        // count = count + 1;
        // console.log(count);
        setCount(count + 1);
    }


    return(
        <>
            <h1 align="center">Component 14</h1>  
            count : {count} <br />
            <button onClick={btnClick}>Button</button>
        </>
    );
}

export default Comp14;