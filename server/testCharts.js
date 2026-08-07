const {
  generateMarketChart,
  generatePricingChart
} = require("./charts/chartGenerator");

async function run() {
  try {
    await generateMarketChart();
    await generatePricingChart();

    console.log("🎉 Charts Generated Successfully");
  } catch (error) {
    console.error("Error generating charts:", error);
  }
}

run();