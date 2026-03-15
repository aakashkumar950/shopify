
import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Tasks from "./pages/Tasks";

function App(){
 return(
  <BrowserRouter>
   <Routes>
    <Route path="/" element={<Dashboard/>}/>
    <Route path="/products" element={<Products/>}/>
    <Route path="/tasks" element={<Tasks/>}/>
   </Routes>
  </BrowserRouter>
 );
}
export default App;
