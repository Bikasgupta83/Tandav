const User = require("../models/User");
const StoreConfig = require("../models/StoreConfig"); // Import StoreConfig model
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// @desc    Register new user & auto-create default StoreConfig
const signupUser = async (req, res) => {
  try {
    const { name, username, email, password } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).json({ success: false, message: "Please fill all fields" });
    }

    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ success: false, message: "User with this email or username already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 1. Create the new user
    const user = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
    });

    if (user) {
      // 2. Automatically create a default StoreConfig for this new user
      await StoreConfig.create({
        userId: user._id,
        storeName: `${name}'s Store`,
        storeEmail: user.email // Optional: stores their email inside config if needed
      });

      const token = generateToken(user._id);
      res.status(201).json({
        success: true,
        token,
        user: { id: user._id, name: user.name, username: user.username, email: user.email },
      });
    } else {
      res.status(400).json({ success: false, message: "Invalid user data" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Authenticate user
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Please provide email and password" });
    }

    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      const token = generateToken(user._id);
      res.status(200).json({
        success: true,
        token,
        user: { id: user._id, name: user.name, username: user.username, email: user.email },
      });
    } else {
      res.status(401).json({ success: false, message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { signupUser, loginUser };