const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/inventoryDB")
.then(async()=>{
  console.log("Connected to MongoDB");
  
  const userSchema = new mongoose.Schema({
    username: String,
    password: String
  });
  
  const User = mongoose.model("User", userSchema);
  
  const result = await User.create({username:"shailesh@89", password:"Happy@89"});
  console.log("User inserted:", result);
  
  process.exit();
})
.catch(err=>{
  console.log("Error:", err.message);
  process.exit();
});
