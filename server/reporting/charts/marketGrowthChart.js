const { generateChart } = require("./generateChart");

function buildConfig(labels, values) {
  return {
    type: "line",
    data: {
      labels,
      datasets: [{ label: "Market Size ($M)", data: values, borderColor: "#059669", fill: false }]
    },
    options: {
      plugins: { title: { display: true, text: "Projected Market Growth" } }
    }
  };
}

/** labels: string[], values: number[] -> PNG Buffer */
async function generateMarketGrowthChart(labels, values) {
  return generateChart(buildConfig(labels, values));
}

module.exports = { generateMarketGrowthChart, buildConfig };
