import{Routes , Route} from 'react-router-dom'
import Comp7 from './component7'
import Comp8 from './component8'
function Comp12(){
    return(
        <>
        <h1 align="center">component12</h1>
        <Routes>
            <Route path="/" element={<Comp7/>}/>
            <Route path="/home" element={<Comp8/>}/>
            <Route path="/details/:id" element={<Showdetails/>}/>
        </Routes>
        
        {/* <a href="C:\ReactDemo1\MyfirstApp1\MyDemo\src\component7.jsx">open new Component</a> */}

        </>
    )
}export default Comp12