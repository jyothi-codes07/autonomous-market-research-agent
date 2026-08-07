const { v4: uuidv4 } = require("uuid");

/*const { askGeminiJSON } = require("../utils/geminiService");
const { searchMultiple } = require("../utils/searchService");
const {
  generateChartImage,
  buildPricingChartConfig,
  buildMarketGrowthChartConfig,
  buildSentimentChartConfig
} = require("../utils/chartService");
const { generateReportPDF } = require("../utils/pdfService");*/
const Report = require("../models/Report");
const mockReport = require("../data/mockReport");

// POST /api/reports
// body: { startupIdea: "a subscription box for indoor plants" }
async function generateReport(req, res, next) {
  try {
    const { startupIdea } = req.body;
    if (!startupIdea || startupIdea.trim().length < 3) {
      return res.status(400).json({ success: false, message: "Please provide a startupIdea in the request body." });
    }

    // STEP 1: Agent plans its own research queries
    const planPrompt = `A user wants a market research report for this startup idea: "${startupIdea}".
Generate 5 specific, high-value Google search queries that would help research:
- direct competitors and their pricing
- market size and growth trends
- customer reviews / complaints about existing solutions
- industry trends for this niche
Return JSON in this exact shape: { "queries": ["...", "...", "...", "...", "..."] }`;

    const plan = await askGeminiJSON(planPrompt);
    const queries = plan.queries || [startupIdea];

    // STEP 2: Autonomous web research
    const searchResults = await searchMultiple(queries);
    const researchContext = searchResults
      .map((block) => {
        const snippets = block.results.map((r) => `- ${r.title}: ${r.snippet} (${r.link})`).join("\n");
        return `Query: "${block.query}"\n${snippets || "No results found."}`;
      })
      .join("\n\n");

    // STEP 3: Synthesis into structured report data
    const synthesisPrompt = `You are a senior market research analyst. A startup idea is described below,
along with raw web search snippets gathered about it. Synthesize this into a complete market research
report. If search data is thin, use your own general knowledge to fill gaps reasonably, but stay realistic.

STARTUP IDEA: "${startupIdea}"

RAW RESEARCH DATA:
${researchContext || "No live search data was available; rely on general knowledge."}

Return JSON in EXACTLY this shape:
{
  "startupIdea": "${startupIdea}",
  "executiveSummary": "3-4 paragraph overview of the opportunity",
  "marketOverview": "3-4 paragraph description of the market, size, and trends",
  "marketGrowthChartData": { "labels": ["2022","2023","2024","2025","2026"], "values": [numbers] },
  "competitors": [
    { "name": "Competitor name", "pricing": "e.g. $9.99/mo", "strengths": "text", "weaknesses": "text" }
  ],
  "pricingChartData": { "labels": ["Competitor A","Competitor B","Competitor C"], "values": [numbers] },
  "customerSentiment": {
    "summary": "2-3 paragraph summary of what customers say about existing solutions",
    "positiveThemes": ["theme1","theme2","theme3"],
    "negativeThemes": ["theme1","theme2","theme3"],
    "sentimentScores": { "positive": number, "neutral": number, "negative": number }
  },
  "swot": {
    "strengths": ["...","..."],
    "weaknesses": ["...","..."],
    "opportunities": ["...","..."],
    "threats": ["...","..."]
  },
  "recommendations": ["actionable recommendation 1", "actionable recommendation 2", "..."],
  "sources": ["url1","url2","..."]
}
Include at least 3 competitors. sentimentScores values should sum to 100.`;

    const reportData = await askGeminiJSON(synthesisPrompt, { temperature: 0.6 });

    // STEP 4: Generate charts
    const [pricingChart, marketGrowthChart, sentimentChart] = await Promise.all([
      generateChartImage(buildPricingChartConfig(reportData.pricingChartData.labels, reportData.pricingChartData.values)).catch(() => null),
      generateChartImage(buildMarketGrowthChartConfig(reportData.marketGrowthChartData.labels, reportData.marketGrowthChartData.values)).catch(() => null),
      generateChartImage(
        buildSentimentChartConfig(
          reportData.customerSentiment.sentimentScores.positive,
          reportData.customerSentiment.sentimentScores.neutral,
          reportData.customerSentiment.sentimentScores.negative
        )
      ).catch(() => null)
    ]);

    // STEP 5: Build the PDF
    const filename = `report-${uuidv4()}.pdf`;
    generateReportPDF(filename, reportData, { pricingChart, marketGrowthChart, sentimentChart });
    const reportUrl = `/reports/${filename}`;

    // STEP 6: Save to MongoDB so it can be looked up later
    const savedReport = await Report.create({ ...reportData, reportUrl });

    // Give the PDF a moment to finish writing to disk before responding
    setTimeout(() => {
      res.json({
        success: true,
        reportId: savedReport._id,
        reportUrl,
        data: reportData
      });
    }, 800);
  } catch (err) {
    next(err); // passes to errorMiddleware.js instead of crashing the process
  }
}

// GET /api/reports/mock
// Returns a static example report instantly - no API keys needed.
// Useful for frontend development or as a demo fallback if live APIs flake.
function getMockReport(req, res) {
  res.json({ success: true, data: mockReport, note: "This is static mock data, not a live-generated report." });
}

// GET /api/reports/:id
// Fetch a previously generated report from MongoDB by its id
async function getReportById(req, res, next) {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ success: false, message: "Report not found." });
    }
    res.json({ success: true, data: report });
  } catch (err) {
    next(err);
  }
}

// GET /api/reports
// List all previously generated reports (most recent first)
async function getAllReports(req, res, next) {
  try {
    const reports = await Report.find().select("startupIdea reportUrl createdAt").sort({ createdAt: -1 });
    res.json({ success: true, count: reports.length, data: reports });
  } catch (err) {
    next(err);
  }
}

module.exports = { generateReport, getMockReport, getReportById, getAllReports };