
import React,{useEffect,useState} from "react";
import API from "../api";

function Tasks(){
 const [tasks,setTasks]=useState([]);

 useEffect(()=>{
  API.get("/tasks").then(res=>setTasks(res.data));
 },[]);

 const toggleTask=(id,status)=>{
  API.put(`/tasks/${id}`,{status:!status}).then(res=>{
   setTasks(tasks.map(t=>t._id===id?res.data:t));
  });
 };

 return(
  <div>
   <h2>Training Tasks</h2>
   {tasks.map(t=>(
    <div key={t._id}>
     <input type="checkbox" checked={t.status} onChange={()=>toggleTask(t._id,t.status)}/>
     {t.taskName}
    </div>
   ))}
  </div>
 );
}
export default Tasks;
