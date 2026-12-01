const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const dns = require("dns");

const connectDB = require("./config/db");

dotenv.config();

// 【entity-MongoDB¦canonical_name=MongoDB】 DNS
dns.setServers(["8.8.8.8"]);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
app.use(async (req, res, next) => {
  try {
    await connectDB();
    console.log("MongoDB Connected Successfully");
    next();
  } catch (err) {
    console.log("MongoDB Connection Failed:", err.message);
    res.status(500).json({ message: "Database connection failed" });
  }
});

// Student Routes
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

// Home Route
app.get("/", (req, res) => {
  res.send("Student Management API is Running");
});

// Start Server
const PORT = process.env.PORT || 5000;

module.exports = app;

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}