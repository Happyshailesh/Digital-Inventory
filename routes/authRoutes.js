const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");

/* LOGIN */
router.post("/login", async (req, res) => {

  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) {
    return res.json({ success: false });
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return res.json({ success: false });
  }

  res.json({
    success: true,
    role: user.role
  });

});

module.exports = router;