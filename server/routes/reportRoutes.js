const express = require("express");
const router = express.Router();
const {
  generateReport,
  getMockReport,
  getReportById,
  getAllReports
} = require("../controllers/reportController");

// GET /api/reports/mock  -> static instant example, no API keys required
router.get("/mock", getMockReport);

// GET /api/reports  -> list all saved reports
router.get("/", getAllReports);

// GET /api/reports/:id  -> fetch one saved report
router.get("/:id", getReportById);

// POST /api/reports  -> { startupIdea: "..." } runs the full pipeline
router.post("/", generateReport);

module.exports = router;
