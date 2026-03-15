
const mongoose = require("mongoose");
const TaskSchema = new mongoose.Schema({
  taskName:String,
  day:Number,
  status:{type:Boolean,default:false}
});
module.exports = mongoose.model("Task", TaskSchema);
