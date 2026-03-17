const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

/*
 GET ALL PRODUCTS
*/
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/*
 GET SINGLE PRODUCT
*/
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/*
 CREATE PRODUCT
*/
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      description: req.body.description || "",
      price: req.body.price,
      quantity: req.body.quantity,
      category: req.body.category || "General",
      image: req.file ? req.file.filename : "",
      createdAt: new Date()
    });

    const saved = await product.save();
    res.status(201).json(saved);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/*
 UPDATE PRODUCT
*/
router.put("/:id", async (req, res) => {
  try {

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!updated) return res.status(404).json({ message: "Product not found" });

    res.json(updated);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/*
 DELETE PRODUCT
*/
router.delete("/:id", async (req, res) => {
  try {

    const removed = await Product.findByIdAndDelete(req.params.id);

    if (!removed) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;