// Run with: node testPDF.js
// Generates a complete report PDF using only mock data - proves the
// pdf/ and charts/ code works end to end, independent of the Gemini/
// Express side of the project.

const sampleReport = require("./mock/sampleReport.json");
const { generatePDF } = require("./pdf/generatePDF");
const { generatePricingChart } = require("./charts/pricingChart");
const { generateMarketGrowthChart } = require("./charts/marketGrowthChart");
const { generateSentimentChart } = require("./charts/sentimentChart");

async function run() {
  console.log("Generating charts...");

  const [pricingChart, marketGrowthChart, sentimentChart] = await Promise.all([
    generatePricingChart(
      sampleReport.pricingChartData.labels,
      sampleReport.pricingChartData.values
    ).catch((err) => {
      console.warn("Pricing chart failed (continuing without it):", err.message);
      return null;
    }),
    generateMarketGrowthChart(
      sampleReport.marketGrowthChartData.labels,
      sampleReport.marketGrowthChartData.values
    ).catch((err) => {
      console.warn("Market growth chart failed (continuing without it):", err.message);
      return null;
    }),
    generateSentimentChart(
      sampleReport.customerSentiment.sentimentScores.positive,
      sampleReport.customerSentiment.sentimentScores.neutral,
      sampleReport.customerSentiment.sentimentScores.negative
    ).catch((err) => {
      console.warn("Sentiment chart failed (continuing without it):", err.message);
      return null;
    })
  ]);

  console.log("Building PDF...");
  const filePath = generatePDF(
    sampleReport,
    { pricingChart, marketGrowthChart, sentimentChart },
    "test-report.pdf"
  );

  // Give pdfkit's write stream a moment to finish before exiting
  setTimeout(() => {
    console.log("✅ PDF generated at:", filePath);
    console.log("Open it directly to check formatting and charts.");
  }, 800);
}

run().catch((err) => {
  console.error("❌ Test failed:", err.message);
  process.exit(1);
});
