const { generateChart } = require("./generateChart");

function buildConfig(labels, values) {
  return {
    type: "bar",
    data: {
      labels,
      datasets: [{ label: "Price ($)", data: values, backgroundColor: "#4F46E5" }]
    },
    options: {
      plugins: { title: { display: true, text: "Competitor Pricing Comparison" } }
    }
  };
}

/** labels: string[], values: number[] -> PNG Buffer */
async function generatePricingChart(labels, values) {
  return generateChart(buildConfig(labels, values));
}

module.exports = { generatePricingChart, buildConfig };
