const router = require("express").Router();
const bcrypt = require("bcrypt");
const User = require("../models/User");

router.post("/create", async (req, res) => {

  const hash = await bcrypt.hash(req.body.password, 10);

  const user = new User({
    username: req.body.username,
    password: hash,
    role: req.body.role
  });

  await user.save();

  res.send("User Created");
});

module.exports = router;
