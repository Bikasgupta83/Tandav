// controllers/authController.js

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const StoreConfig = require("../models/StoreConfig");

const generateToken = (userId) => jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

const publicUser = (user) => ({ id: user._id, name: user.name, username: user.username, email: user.email });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USERNAME_RE = /^[a-z0-9_]{3,30}$/;

// @route POST /api/auth/signup  - register user and auto-create a first (blank) store
const signupUser = async (req, res) => {
  try {
    const { name, username, email, password } = req.body || {};

    if (!name || !username || !email || !password) {
      return res.status(400).json({ success: false, message: "Please fill all fields" });
    }

    const cleanName = String(name).trim().slice(0, 80);
    const cleanUsername = String(username).trim().toLowerCase();
    const cleanEmail = String(email).trim().toLowerCase();

    if (!cleanName) return res.status(400).json({ success: false, message: "Please enter your name" });
    if (!USERNAME_RE.test(cleanUsername)) {
      return res.status(400).json({
        success: false,
        message: "Username must be 3-30 characters: lowercase letters, numbers and underscores only",
      });
    }
    if (!EMAIL_RE.test(cleanEmail)) return res.status(400).json({ success: false, message: "Please enter a valid email address" });
    if (String(password).length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }

    const exists = await User.findOne({ $or: [{ email: cleanEmail }, { username: cleanUsername }] });
    if (exists) {
      return res.status(409).json({ success: false, message: "User with this email or username already exists" });
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);
    const user = await User.create({ name: cleanName, username: cleanUsername, email: cleanEmail, password: hashedPassword });

    await StoreConfig.create({
      userId: user._id,
      storeName: `${cleanName}'s Store`,
      storeEmail: user.email,
    });

    return res.status(201).json({ success: true, token: generateToken(user._id), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "User with this email or username already exists" });
    }
    console.error("Signup error:", error);
    return res.status(500).json({ success: false, message: "Could not create your account" });
  }
};

// @route POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Please provide email and password" });
    }

    const user = await User.findOne({ email: String(email).trim().toLowerCase() });
    if (user && (await bcrypt.compare(String(password), user.password))) {
      return res.status(200).json({ success: true, token: generateToken(user._id), user: publicUser(user) });
    }

    return res.status(401).json({ success: false, message: "Invalid email or password" });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Could not log you in" });
  }
};

// @route GET /api/auth/me  - validates the stored token and returns the current user
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(401).json({ success: false, message: "Account no longer exists" });
    return res.status(200).json({ success: true, user: publicUser(user) });
  } catch (error) {
    console.error("Get me error:", error);
    return res.status(500).json({ success: false, message: "Could not load your account" });
  }
};

module.exports = { signupUser, loginUser, getMe };
