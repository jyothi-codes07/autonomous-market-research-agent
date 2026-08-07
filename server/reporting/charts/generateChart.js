const axios = require("axios");

/**
 * Renders any Chart.js config into a PNG buffer via QuickChart.io.
 * Used by pricingChart.js, marketGrowthChart.js, sentimentChart.js so
 * there's exactly one place that talks to the network.
 */
async function generateChart(chartConfig, { width = 700, height = 400 } = {}) {
  const response = await axios.post(
    "https://quickchart.io/chart",
    {
      chart: chartConfig,
      width,
      height,
      backgroundColor: "white",
      format: "png"
    },
    { responseType: "arraybuffer", timeout: 20000 }
  );
  return Buffer.from(response.data);
}

module.exports = { generateChart };
