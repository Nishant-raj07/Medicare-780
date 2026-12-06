const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/onlinedb")
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:", err);
  });

// Common Routes
app.use("/api", require("./routes/commanRoutes"));

// Test API
app.get("/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server OK",
  });
});

// Appointment Test
app.get("/api/test-appointment", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Appointment API is working",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});