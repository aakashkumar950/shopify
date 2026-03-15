
const express=require("express");
const router=express.Router();
const Project=require("../models/Project");

router.post("/",async(req,res)=>{
 const p=new Project(req.body);
 await p.save();
 res.json(p);
});

router.get("/",async(req,res)=>{
 const data=await Project.find();
 res.json(data);
});

module.exports=router;
