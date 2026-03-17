const router = require("express").Router();
const Category = require("../models/Category");

router.post("/", async (req, res) => {
  const c = new Category(req.body);
  await c.save();
  res.send(c);
});

router.get("/", async (req, res) => {
  const data = await Category.find();
  res.send(data);
});

module.exports = router;
