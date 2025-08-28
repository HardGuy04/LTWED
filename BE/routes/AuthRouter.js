const User = require("../db/userModel");
const express = require("express");
const router = express.Router();
const generateJwtToken = require("../config/jwt");
const authenticateToken = require("../middlewares/auth");

router.post("/login", async (req, res) => {
  const { login_name, password } = req.body;

  try {
    const user = await User.findOne({
      login_name: login_name,
      password: password,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const token = generateJwtToken(user);

    return res.json({
      message: "Login successful",
      token: token,
      user: {
        _id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        location: user.location,
        occupation: user.occupation,
        description: user.description,
        login_name: user.login_name,
      },
    });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.get("/test-auth", authenticateToken, (req, res) => {
  res.json({
    success: true,
    message: "Authentication working",
    user: req.user,
  });
});

router.post("/register", async (req, res) => {
  try {
    const user = await User.findOne({
      login_name: req.body.login_name,
    });

    if (user) {
      return res
        .status(400)
        .json({ message: "Bad request. login_name has existed" });
    }
    const newUser = new User(req.body);
    await newUser.save();
    return res.status(200).json({ message: "New user created" });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

module.exports = router;
