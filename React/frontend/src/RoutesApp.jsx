import{BrowserRouter, Routes, Route} from "react-router";
import Grid from "./Grid";
import Inserir from "./Inserir";


function RoutesApp(){

    return(
       <BrowserRouter>
            <Routes>
                <Route path="/" exact element={<Grid/>}/>
                <Route path="/Inserir" exact element={<Inserir/>}/>
            </Routes>
         </BrowserRouter>
    )
}

export default RoutesApp;