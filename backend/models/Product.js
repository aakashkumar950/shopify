
const mongoose = require("mongoose");
const ProductSchema = new mongoose.Schema({
  title:String,
  price:Number,
  comparePrice:Number,
  sku:String,
  inventory:Number,
  collection:String,
  description:String
});
module.exports = mongoose.model("Product", ProductSchema);
