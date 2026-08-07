const { generateChart } = require("./generateChart");

function buildConfig(positive, neutral, negative) {
  return {
    type: "pie",
    data: {
      labels: ["Positive", "Neutral", "Negative"],
      datasets: [{ data: [positive, neutral, negative], backgroundColor: ["#22C55E", "#FACC15", "#EF4444"] }]
    },
    options: {
      plugins: { title: { display: true, text: "Customer Sentiment Breakdown" } }
    }
  };
}

/** positive/neutral/negative: numbers (ideally summing to 100) -> PNG Buffer */
async function generateSentimentChart(positive, neutral, negative) {
  return generateChart(buildConfig(positive, neutral, negative));
}

module.exports = { generateSentimentChart, buildConfig };
