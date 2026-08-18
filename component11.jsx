import{Routes , Route} from 'react-router-dom'
import Comp7 from './component7'
import Comp8 from './component8'
function Comp11(){
    return(
        <>
        <Routes>
            <Route path="/" element={<Comp7/>}/>
            <Route path="/home" element={<Comp8/>}/>
        </Routes>
        <h1 align="center">component11</h1>
        {/* <a href="C:\ReactDemo1\MyfirstApp1\MyDemo\src\component7.jsx">open new Component</a> */}

        </>
    )
}export default Comp11