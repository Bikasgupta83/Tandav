
// middleware/authMiddleware.js

const jwt = require("jsonwebtoken");
const User = require("../models/User");

const getToken = (req) => {
    // HTTP-only cookie authentication
    if (req.cookies?.token) {
        return req.cookies.token;
    }

    // Temporary backward compatibility: Bearer token
    const authHeader = req.headers.authorization;

    if (authHeader?.startsWith("Bearer ")) {
        return authHeader.split(" ")[1];
    }

    return null;
};

// Verify authentication and account status
const verifyToken = async (req, res, next) => {
    const token = getToken(req);

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Not authorized, no token",
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const userId = decoded.id || decoded.userId;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Invalid token payload",
            });
        }

        // Check whether the account still exists and is active
        const user = await User.findById(userId).select("status");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found",
            });
        }

        if (user.status === "suspended") {
            return res.status(403).json({
                success: false,
                message: "Your account has been suspended. Please contact support.",
            });
        }

        if (user.status === "inactive") {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive. Please contact support.",
            });
        }

        req.user = {
            id: userId,
        };

        next();
    } catch (error) {
        // Invalid or expired JWT
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Token invalid or expired",
            });
        }

        console.error("Authentication middleware error:", error);

        return res.status(500).json({
            success: false,
            message: "Authentication verification failed",
        });
    }
};

// Verify whether the authenticated user is a Super Admin
const requireSuperAdmin = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("role");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found",
            });
        }

        if (user.role !== "superadmin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Super Admin permission required.",
            });
        }

        req.admin = user;

        next();
    } catch (error) {
        console.error("Super Admin authorization error:", error);

        return res.status(500).json({
            success: false,
            message: "Authorization failed",
        });
    }
};

// Backward compatibility for existing routes
const protect = verifyToken;

module.exports = {
    verifyToken,
    protect,
    requireSuperAdmin,
};
