
const express=require("express");
const router=express.Router();
const Task=require("../models/Task");

router.post("/",async(req,res)=>{
 const t=new Task(req.body);
 await t.save();
 res.json(t);
});

router.get("/",async(req,res)=>{
 const data=await Task.find();
 res.json(data);
});

router.put("/:id",async(req,res)=>{
 const t=await Task.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true});
 res.json(t);
});

module.exports=router;
