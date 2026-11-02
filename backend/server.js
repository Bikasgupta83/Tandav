// server.js

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const dns = require("dns"); // 1. Import Node's DNS module
const passport = require("passport"); // 2. Import passport
const connectDB = require("./config/db");
const configRoutes = require("./routes/configRoutes");
const authRoutes = require("./routes/authRoutes");

// Load environment variables
dotenv.config();

// Load passport configuration (Make sure this file exists at config/passport.js)
require("./config/passport"); 

// 2. Force Node.js to use reliable public DNS servers (Google DNS)
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(passport.initialize()); // 3. Initialize passport middleware

// Mount Routes
app.use("/api/config", configRoutes);
app.use("/api/auth", authRoutes);

// Base route check
app.get("/", (req, res) => {
  res.send("Tandav Multi-Tenant SaaS API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});