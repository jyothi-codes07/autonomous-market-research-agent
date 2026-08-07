// Run with: node testCharts.js
// Generates the three chart PNGs on their own (no PDF involved) so you
// can eyeball each chart quickly while debugging chart config specifically.

const fs = require("fs");
const path = require("path");
const sampleReport = require("./mock/sampleReport.json");
const { generatePricingChart } = require("./charts/pricingChart");
const { generateMarketGrowthChart } = require("./charts/marketGrowthChart");
const { generateSentimentChart } = require("./charts/sentimentChart");

const OUTPUT_DIR = path.join(__dirname, "output");

async function saveChart(name, bufferPromise) {
  try {
    const buffer = await bufferPromise;
    if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    const filePath = path.join(OUTPUT_DIR, `${name}.png`);
    fs.writeFileSync(filePath, buffer);
    console.log(`✅ ${name}.png saved to`, filePath);
  } catch (err) {
    console.error(`❌ ${name} chart failed:`, err.message);
  }
}

async function run() {
  await saveChart(
    "pricing-chart",
    generatePricingChart(sampleReport.pricingChartData.labels, sampleReport.pricingChartData.values)
  );

  await saveChart(
    "market-growth-chart",
    generateMarketGrowthChart(sampleReport.marketGrowthChartData.labels, sampleReport.marketGrowthChartData.values)
  );

  await saveChart(
    "sentiment-chart",
    generateSentimentChart(
      sampleReport.customerSentiment.sentimentScores.positive,
      sampleReport.customerSentiment.sentimentScores.neutral,
      sampleReport.customerSentiment.sentimentScores.negative
    )
  );

  console.log("Done. Check the output/ folder for the PNG files.");
}

run();
