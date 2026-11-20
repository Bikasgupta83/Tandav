
const express = require("express");
const router = express.Router();

const {
    getAllUsers,
    getUserDetails,
    updateUser,
    suspendUser,
    reactivateUser,
    deleteUser,
} = require("../controllers/adminUserController");

const {
    verifyToken,
    requireSuperAdmin,
} = require("../middleware/authMiddleware");

// All routes require authentication and Super Admin access
router.use(verifyToken, requireSuperAdmin);

// Get all users
router.get("/users", getAllUsers);

// Get one user's details and associated stores
router.get("/users/:userId", getUserDetails);

// Update user information
router.put("/users/:userId", updateUser);

// Suspend a user
router.patch("/users/:userId/suspend", suspendUser);

// Reactivate a user
router.patch("/users/:userId/reactivate", reactivateUser);

// Delete a user
router.delete("/users/:userId", deleteUser);

module.exports = router;
