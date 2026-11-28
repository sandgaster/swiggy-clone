import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Restaurent1 from "./component/Restaurant1/Restaurent1";


function App(){
    return (
        <Routes>
           <Route path="/" element={<Home/>}></Route>
           <Route path="/restaurant" element={<Restaurent1/>}>
            
           </Route>
        </Routes>
    )
}

export default App
        
