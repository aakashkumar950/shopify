
import React,{useEffect,useState} from "react";
import API from "../api";

function Products(){
 const [products,setProducts]=useState([]);

 useEffect(()=>{
  API.get("/products").then(res=>setProducts(res.data));
 },[]);

 return(
  <div>
   <h2>Products</h2>
   {products.map(p=>(
    <div key={p._id}>
     <h4>{p.title}</h4>
     <p>${p.price}</p>
    </div>
   ))}
  </div>
 );
}
export default Products;
