
import React,{useEffect,useState} from "react";
import API from "../api";

function Dashboard(){
 const [projects,setProjects]=useState([]);

 useEffect(()=>{
  API.get("/projects").then(res=>setProjects(res.data));
 },[]);

 return(
  <div>
   <h2>Shopify Training Dashboard</h2>
   {projects.map(p=>(
    <div key={p._id}>
     <h3>{p.brandName}</h3>
     <p>Niche: {p.niche}</p>
    </div>
   ))}
  </div>
 );
}
export default Dashboard;
