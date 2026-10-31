// controllers/configController.js

const StoreConfig = require("../models/StoreConfig");


// ======================================
// GET ALL STORES FOR LOGGED-IN USER
// ======================================
const getAllStores = async (req, res) => {
  try {
    // Strictly fetch stores belonging to the authenticated token user ID
    let stores = await StoreConfig.find({ userId: req.user.id }).sort({ createdAt: 1 });

    // If user has zero stores, automatically create a default one for them
    if (!stores || stores.length === 0) {
      const newStore = await StoreConfig.create({
        userId: req.user.id,
        storeName: "My First Store"
      });
      stores = [newStore];
    }

    return res.status(200).json({
      success: true,
      count: stores.length,
      data: stores
    });
  } catch (error) {
    console.error("Get all stores error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch stores" });
  }
};

// ======================================
// GET PARTICULAR STORE CONFIGURATION
// ======================================
const getConfig = async (req, res) => {
  try {
    const { storeId } = req.query;
    let config;

    if (storeId) {
      // Find store by ID AND ensure it belongs strictly to this user
      config = await StoreConfig.findOne({
        _id: storeId,
        userId: req.user.id
      });
    }

    // If no storeId provided or not found, grab the user's first store
    if (!config) {
      config = await StoreConfig.findOne({ userId: req.user.id }).sort({ createdAt: 1 });
    }

    // Fallback: If user has no store at all, create one tied to req.user.id
    if (!config) {
      config = await StoreConfig.create({
        userId: req.user.id,
        storeName: "My First Store"
      });
    }

    return res.status(200).json({
      success: true,
      data: config
    });
  } catch (error) {
    console.error("Get config error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch store configuration" });
  }
};

// ======================================
// CREATE NEW INDEPENDENT STORE
// ======================================
const createStore = async (req, res) => {
  try {
    const { storeName, storeEmail, storePassword } = req.body;

    const newStore = await StoreConfig.create({
      userId: req.user.id, // Strictly uses the logged-in user token ID
      storeName: storeName?.trim() || "New Store",
      storeEmail: storeEmail || "",
      storePassword: storePassword || ""
    });

    return res.status(201).json({
      success: true,
      message: "Store created successfully",
      data: newStore
    });
  } catch (error) {
    console.error("Create store error:", error);
    return res.status(500).json({ success: false, message: "Failed to create store" });
  }
};

// ======================================
// UPDATE STORE CONFIGURATION
// ======================================
const updateConfig = async (req, res) => {
  try {
    const { storeId } = req.query;

    if (!storeId) {
      return res.status(400).json({ success: false, message: "Store ID is required" });
    }

    const allowedFields = ["storeName", "storeEmail", "storePassword", "templateId", "navbar", "hero", "products", "about", "testimonials", "footer"];
    
    const updateData = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updateData[field] = req.body[field];
      }
    }

    // CRITICAL: Update ONLY if _id matches storeId AND userId strictly matches req.user.id
    const updatedConfig = await StoreConfig.findOneAndUpdate(
      {
        _id: storeId,
        userId: req.user.id
      },
      {
        $set: updateData
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedConfig) {
      return res.status(404).json({ success: false, message: "Store not found or access denied" });
    }

    return res.status(200).json({
      success: true,
      message: "Configuration saved successfully",
      data: updatedConfig
    });
  } catch (error) {
    console.error("Update config error:", error);
    return res.status(500).json({ success: false, message: "Failed to update configuration" });
  }
};

module.exports = {
  getAllStores,
  getConfig,
  createStore,
  updateConfig
};