
const express=require("express");
const router=express.Router();
const Product=require("../models/Product");

router.post("/",async(req,res)=>{
 const p=new Product(req.body);
 await p.save();
 res.json(p);
});

router.get("/",async(req,res)=>{
 const data=await Product.find();
 res.json(data);
});

module.exports=router;
