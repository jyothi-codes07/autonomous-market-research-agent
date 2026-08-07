// server/charts/chartGenerator.js

// Import required modules
const fs = require("fs");
const path = require("path");
const { ChartJSNodeCanvas } = require("chartjs-node-canvas");

// Import chart configuration
const config = require("./chartConfig");

// Import mock report data
const report = require("../mock/report.json");

// Create chart canvas
const chartJSNodeCanvas = new ChartJSNodeCanvas({
  width: config.width,
  height: config.height,
  backgroundColour: config.backgroundColour
});

// ==============================
// Generate TAM / SAM / SOM Chart
// ==============================
async function generateMarketChart() {

  const chartData = {
    type: "bar",

    data: {
      labels: ["TAM", "SAM", "SOM"],

      datasets: [
        {
          label: "Market Size (Billions $)",

          data: [
            report.marketSize.tam,
            report.marketSize.sam,
            report.marketSize.som
          ]
        }
      ]
    },

    options: {
      responsive: false,
      plugins: {
        title: {
          display: true,
          text: "Market Size"
        }
      }
    }
  };

  const image = await chartJSNodeCanvas.renderToBuffer(chartData);

  fs.writeFileSync(
    path.join(__dirname, "../output/tam-chart.png"),
    image
  );

  console.log("✅ TAM Chart Generated");
}

// ===================================
// Generate Competitor Pricing Chart
// ===================================
async function generatePricingChart() {

  const labels = report.competitors.map(c => c.name);

  const prices = report.competitors.map(c => c.price);

  const chartData = {
    type: "bar",

    data: {
      labels,

      datasets: [
        {
          label: "Price ($/Month)",

          data: prices
        }
      ]
    },

    options: {
      responsive: false,

      plugins: {
        title: {
          display: true,
          text: "Competitor Pricing"
        }
      }
    }
  };

  const image = await chartJSNodeCanvas.renderToBuffer(chartData);

  fs.writeFileSync(
    path.join(__dirname, "../output/pricing-chart.png"),
    image
  );

  console.log("✅ Pricing Chart Generated");
}

// ==============================
// Export Functions
// ==============================
module.exports = {
  generateMarketChart,
  generatePricingChart
};