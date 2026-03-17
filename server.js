const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files (HTML, CSS, client assets)
app.use(express.static(__dirname));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

let mongoConnected = false;
mongoose.connect("mongodb://127.0.0.1:27017/inventoryDB")
.then(()=>{
  console.log("✓ MongoDB Connected");
  mongoConnected = true;
})
.catch(err=>{
  console.log("✗ MongoDB Connection Failed:", err.message);
  console.log("⚠ Server running but database is offline. Start MongoDB to enable data persistence.");
});

app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
