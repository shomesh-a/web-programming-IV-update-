
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database connection
const connectDB = require("./config/db");

// Routes
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to TravelMate Backend Server!");
});

// Test API
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "TravelMate Backend is working!"
  });
});

// User Authentication API
app.use("/api/users", userRoutes);

// Start server
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`TravelMate Server running on port ${PORT}`);
  });
};

startServer();
