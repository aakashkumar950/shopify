
const mongoose = require("mongoose");
const ProjectSchema = new mongoose.Schema({
  brandName:String,
  niche:String,
  targetCustomer:String,
  brandVoice:String,
  currency:String,
  timezone:String
});
module.exports = mongoose.model("Project", ProjectSchema);
