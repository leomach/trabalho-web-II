import { BrowserRouter, Routes, Route } from "react-router";
import Login from "./Login";
import Grid from "./Grid";


function RoutesApp(){

    return(
       <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login/>}/>
                <Route path="/Tarefas" element={<Grid/>}/>
            </Routes>
         </BrowserRouter>
    )
}

export default RoutesApp;
