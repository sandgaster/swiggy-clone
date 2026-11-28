import React from "react";
import Reactdom from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";


function main(){
    return(
        <BrowserRouter>
            <App/>
        </BrowserRouter>
    );
}




const root = Reactdom.createRoot(document.getElementById('root'))
root.render(main())