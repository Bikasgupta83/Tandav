
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const StoreConfig = require("../models/StoreConfig");
const sendEmail = require("../utils/sendEmail");
const crypto = require("crypto");

const { setAuthCookie, clearAuthCookie } = require("../utils/authCookie");

const generateToken = (userId) =>
    jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

const hashOtp = (otp) => crypto.createHash("sha256").update(String(otp)).digest("hex");

const publicUser = (user) => ({
    id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    role: user.role || "user",
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USERNAME_RE = /^[a-z0-9_]{3,30}$/;

// POST /api/auth/signup
const signupUser = async (req, res) => {
    try {
        const { name, username, email, password } = req.body || {};

        if (!name || !username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields",
            });
        }

        const cleanName = String(name).trim().slice(0, 80);
        const cleanUsername = String(username).trim().toLowerCase();
        const cleanEmail = String(email).trim().toLowerCase();

        if (!cleanName) {
            return res.status(400).json({
                success: false,
                message: "Please enter your name",
            });
        }

        if (!USERNAME_RE.test(cleanUsername)) {
            return res.status(400).json({
                success: false,
                message: "Username must be 3-30 characters: lowercase letters, numbers and underscores only",
            });
        }

        if (!EMAIL_RE.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address",
            });
        }

        if (String(password).length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters",
            });
        }

        const exists = await User.findOne({
            $or: [
                { email: cleanEmail },
                { username: cleanUsername },
            ],
        });

        if (exists) {
            return res.status(409).json({
                success: false,
                message: "User with this email or username already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(String(password), 10);

        const user = await User.create({
            name: cleanName,
            username: cleanUsername,
            email: cleanEmail,
            password: hashedPassword,
            role: "user",
        });

        await StoreConfig.create({
            userId: user._id,
            storeName: `${cleanName}'s Store`,
            storeEmail: user.email,
        });

        const token = generateToken(user._id);

        setAuthCookie(res, token);

        return res.status(201).json({
            success: true,
            message: "Account created successfully",
            user: publicUser(user),
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "User with this email or username already exists",
            });
        }

        console.error("Signup error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not create your account",
        });
    }
};

// POST /api/auth/login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        const user = await User.findOne({
            email: String(email).trim().toLowerCase(),
        });

        if (user && user.password &&
            await bcrypt.compare(String(password), user.password)) {

            const token = generateToken(user._id);

            setAuthCookie(res, token);

            return res.status(200).json({
                success: true,
                message: "Login successful",
                user: publicUser(user),
            });
        }

        return res.status(401).json({
            success: false,
            message: "Invalid email or password",
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not log you in",
        });
    }
};

// GET /api/auth/me
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Account no longer exists",
            });
        }

        return res.status(200).json({
            success: true,
            user: publicUser(user),
        });

    } catch (error) {
        console.error("Get me error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not load your account",
        });
    }
};

// POST /api/auth/logout
const logoutUser = (req, res) => {
    clearAuthCookie(res);

    return res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
};


const forgotPassword = async (req, res) => {
    try {
        const email = String(req.body?.email || "")
            .trim()
            .toLowerCase();

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required.",
            });
        }

        const user = await User.findOne({ email });

        // Avoid revealing whether an email is registered.
        if (!user) {
            return res.status(200).json({
                success: true,
                message: "If this email is registered, a verification code will be sent.",
            });
        }

        // Generate a six-digit OTP.
        const otp = crypto.randomInt(100000, 1000000).toString();

        user.resetOtpHash = hashOtp(otp);
        user.resetOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
        user.isResetOtpVerified = false;

        await user.save();

        // Send verification email.
        await sendEmail({
            to: user.email,
            subject: "Tandav Password Reset Code",
            text: `Your 6-digit verification code is ${otp}. It is valid for 10 minutes.`,
            html: `
                <p>Your 6-digit verification code is:</p>
                <h2>${otp}</h2>
                <p>This code expires in 10 minutes.</p>
                <p>If you did not request a password reset, please ignore this email.</p>
            `,
        });

        return res.status(200).json({
            success: true,
            message: "If this email is registered, a verification code will be sent.",
        });

    } catch (error) {
        console.error("Forgot password error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to process your password reset request. Please try again.",
        });
    }
};


const verifyResetCode = async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase();
        const code = String(req.body.code ?? req.body.otp ?? "").trim();

        if (!email || !code) {
            return res.status(400).json({
                success: false,
                message: "Email and code are required.",
            });
        }

        const user = await User.findOne({ email }).select(
            "+resetOtpHash +resetOtpExpires +isResetOtpVerified"
        );

        if (!user || !user.resetOtpHash || !user.resetOtpExpires) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired code.",
            });
        }

        const isExpired = new Date(user.resetOtpExpires).getTime() <= Date.now();
        const isMatch = user.resetOtpHash === hashOtp(code);

        if (isExpired || !isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired code.",
            });
        }

        user.isResetOtpVerified = true;
        await user.save();

        return res.status(200).json({ success: true, message: "Code verified." });
    } catch (error) {
        console.error("Verify code error:", error);
        return res.status(500).json({ success: false, message: "Server error verifying code." });
    }
};

const resetPassword = async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase();
        const { newPassword } = req.body;

        if (!email || !newPassword || newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Valid email and password (at least 6 characters) are required.",
            });
        }

        const user = await User.findOne({
            email,
            isResetOtpVerified: true,
            resetOtpExpires: { $gt: new Date() },
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Verification expired or not completed. Please start again.",
            });
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        user.resetOtpHash = undefined;
        user.resetOtpExpires = undefined;
        user.isResetOtpVerified = false;
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password updated successfully.",
        });
    } catch (error) {
        console.error("Reset password error:", error);
        return res.status(500).json({ success: false, message: "Server error resetting password." });
    }
};

module.exports = {
    signupUser,
    loginUser,
    getMe,
    logoutUser,
    forgotPassword,
    verifyResetCode,
    resetPassword,
};
