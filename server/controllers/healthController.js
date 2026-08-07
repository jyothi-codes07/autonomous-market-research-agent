const mongoose = require("mongoose");

// GET /api/health
function getHealth(req, res) {
  const dbStates = [
    "disconnected",
    "connected",
    "connecting",
    "disconnecting",
  ];

  const dbState = dbStates[mongoose.connection.readyState] || "unknown";

  res.status(200).json({
    success: true,
    status: "ok",
    database: dbState,
    timestamp: new Date().toISOString(),
  });
}

// Export the function
module.exports = {
  getHealth,
};