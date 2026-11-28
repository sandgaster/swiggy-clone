import React from "react";
import Home from "./pages/Home";
import { Route, Router, Routes } from "react-router";


function App(){
    return (
        <Routes>
           <Route path="/" element={<Home/>}></Route>
           <Route path="/restaurant" element={<Restaurent1/>}></Route>
        </Routes>
    )
}

export default App
        
