# Reporting Module

Self-contained PDF + chart generation for the Market Research Agent.
No Express, no MongoDB, no Gemini required to test this — it runs entirely
off mock data so you can build/debug it independently of the AI teammate's work.

## Setup

```bash
cd server
npm install
```

## Test it

```bash
npm run test:pdf      # generates output/test-report.pdf from mock data
npm run test:charts   # generates output/*.png chart images individually
```

Open `output/test-report.pdf` directly to check formatting and charts render correctly.

## How it plugs into the rest of the app

Whoever owns the Express/AI side calls this module like:

```js
const { generatePDF } = require("./reporting/pdf/generatePDF");
const { generatePricingChart } = require("./reporting/charts/pricingChart");
const { generateMarketGrowthChart } = require("./reporting/charts/marketGrowthChart");
const { generateSentimentChart } = require("./reporting/charts/sentimentChart");

// reportData = whatever the Gemini pipeline produces, same shape as mock/sampleReport.json

const [pricingChart, marketGrowthChart, sentimentChart] = await Promise.all([
  generatePricingChart(reportData.pricingChartData.labels, reportData.pricingChartData.values),
  generateMarketGrowthChart(reportData.marketGrowthChartData.labels, reportData.marketGrowthChartData.values),
  generateSentimentChart(
    reportData.customerSentiment.sentimentScores.positive,
    reportData.customerSentiment.sentimentScores.neutral,
    reportData.customerSentiment.sentimentScores.negative
  )
]);

const pdfPath = generatePDF(reportData, { pricingChart, marketGrowthChart, sentimentChart }, `report-${id}.pdf`);
```

**The contract that matters:** whatever the Gemini/AI code produces needs to match
the shape in `mock/sampleReport.json`. If field names differ (e.g. `pricing` vs
`price`), the PDF will just render blank/undefined in that spot rather than crashing —
so if a section looks empty in the output PDF, check the field name matches first.

## File map

- `pdf/styles.js` — colors, fonts, sizes (change here to reskin the whole report)
- `pdf/pdfTemplate.js` — reusable layout blocks (section titles, bullet lists, etc.)
- `pdf/generatePDF.js` — assembles the full report using the template blocks
- `charts/generateChart.js` — generic QuickChart.io caller (no native canvas build needed)
- `charts/pricingChart.js`, `marketGrowthChart.js`, `sentimentChart.js` — thin wrappers with each chart's specific config
- `mock/sampleReport.json` — the exact data shape everything expects
- `testPDF.js`, `testCharts.js` — standalone scripts, no server needed
- `output/` — where generated PDFs and test PNGs land (gitignored except `.gitkeep`)
