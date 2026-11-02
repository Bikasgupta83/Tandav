const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const router = express.Router();
const { signupUser, loginUser } = require("../controllers/authController");

router.post("/signup", signupUser);
router.post("/login", loginUser);

// ==================== GOOGLE AUTH ROUTES ====================

// 1. Trigger Google Authentication page
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// 2. Google OAuth Callback Route
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: `${process.env.FRONTEND_URL || "http://localhost:5173"}/login` }),
  (req, res) => {
    try {
      // Generate JWT Token for the authenticated user
      const token = jwt.sign(
        { userId: req.user._id, email: req.user.email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      // Redirect user back to frontend dashboard with the token query parameter
      const frontendURL = process.env.FRONTEND_URL || "http://localhost:5173";
      res.redirect(`${frontendURL}/dashboard?token=${token}`);
    } catch (error) {
      const frontendURL = process.env.FRONTEND_URL || "http://localhost:5173";
      res.redirect(`${frontendURL}/login?error=OAuthFailed`);
    }
  }
);

module.exports = router;