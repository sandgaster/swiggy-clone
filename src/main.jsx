import React from "react";
import Reactdom from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router";


function main(){
    return(
        <BrowserRouter>
            <App/>
        </BrowserRouter>
    );
}




const root = Reactdom.createRoot(document.getElementById('root'))
root.render(main())