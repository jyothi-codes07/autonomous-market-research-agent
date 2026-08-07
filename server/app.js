const express = require("express");
const cors = require("cors");
const path = require("path");

const healthRoutes = require("./routes/healthRoutes");
const reportRoutes = require("./routes/reportRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "2mb" }));

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Autonomous Market Research Backend is Running 🚀"
  });
});

// Serve generated PDF reports as static files
app.use("/reports", express.static(path.join(__dirname, "reports")));

// API Routes
app.use("/api/health", healthRoutes);
app.use("/api/reports", reportRoutes);

// 404 + error handling (must be last)
app.use(notFound);
app.use(errorHandler);

// Export app
module.exports = app;
