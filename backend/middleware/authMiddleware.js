
const jwt = require("jsonwebtoken");

const getToken = (req) => {
    // New authentication method: HTTP-only cookie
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

const verifyToken = (req, res, next) => {
    const token = getToken(req);

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Not authorized, no token",
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = {
            id: decoded.id || decoded.userId,
        };

        if (!req.user.id) {
            return res.status(401).json({
                success: false,
                message: "Invalid token payload",
            });
        }

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Token invalid or expired",
        });
    }
};

// Keep protect for existing routes that may use it.
const protect = verifyToken;

module.exports = { verifyToken, protect };
