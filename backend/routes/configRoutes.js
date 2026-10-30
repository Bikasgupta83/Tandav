//routes/configRoutes.js

const express = require("express");
const router = express.Router();

const {
  getAllStores,
  getConfig,
  createStore,
  updateConfig,
} = require("../controllers/configController");

const { verifyToken } = require("../middleware/authMiddleware");

// Get all stores for logged-in user
router.get("/all", verifyToken, getAllStores);

// Get a single store configuration
router.get("/", verifyToken, getConfig);

// Create a new store
router.post("/create", verifyToken, createStore);

// Update store configuration (auto-saves navLinks, styling, etc.)
router.put("/", verifyToken, updateConfig);

module.exports = router;