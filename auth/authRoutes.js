const express = require("express");
const router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const seedAdmin = require("../utils/seedAdmin");
const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
    throw new Error("JWT_SECRET is missing from environment variables");
}
const validateUser = require("../middleware/validateUser");
const authLimiter = require("../middleware/authLimiter");

router.post("/register", authLimiter, validateUser, async (req, res) => {
  try {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please provide name, email and password" });
    }
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create(
      {
        name,
        email,
        password: hashedPassword,
        role: "user"
      });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    next(error);
  }

});

router.post("/login",authLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide valid email and password" });
    }
    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    //  Compare the paassword here using bcrypt.compare
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    // Genrate a JWT Token here using jwt.sign
    const token = jwt.sign(
      {
        id: user._id.toString(),
        email: user.email,
        role: user.role
      },
      jwtSecret,
      { expiresIn: "1h" }
    );
    // send the token in the response.
    res.status(200).json({
      message: "Login Successful",
      token
    });

  } catch (error) {
     if (error.code === 11000) {
        return res.status(409).json({
            message: "User already exists"
        });
    }
    next(error);
  }

});


module.exports = router;