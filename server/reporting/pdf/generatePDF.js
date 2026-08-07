const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const { PAGE } = require("./styles");
const template = require("./pdfTemplate");

const OUTPUT_DIR = path.join(__dirname, "..", "output");

/**
 * Builds the full market research PDF and writes it to /reporting/output.
 *
 * @param {object} data - report content, shape:
 *   {
 *     startupIdea, executiveSummary, marketOverview,
 *     competitors: [{ name, pricing, strengths, weaknesses }],
 *     customerSentiment: { summary, positiveThemes, negativeThemes },
 *     swot: { strengths, weaknesses, opportunities, threats },
 *     recommendations: [string], sources: [string]
 *   }
 * @param {object} charts - PNG buffers (any can be null/omitted):
 *   { pricingChart, marketGrowthChart, sentimentChart }
 * @param {string} filename - e.g. "report-123.pdf"
 * @returns {string} absolute path to the saved PDF
 */
function generatePDF(data, charts = {}, filename = `report-${Date.now()}.pdf`) {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const filePath = path.join(OUTPUT_DIR, filename);
  const doc = new PDFDocument({ margin: PAGE.margin, size: PAGE.size, bufferPages: true });
  doc.pipe(fs.createWriteStream(filePath));

  // Cover
  template.addCoverPage(doc, data);

  // 1. Executive Summary
  doc.addPage();
  template.addSectionTitle(doc, "1. Executive Summary");
  template.addParagraph(doc, data.executiveSummary);

  // 2. Market Overview
  doc.addPage();
  template.addSectionTitle(doc, "2. Market Overview");
  template.addParagraph(doc, data.marketOverview);
  template.addChartImage(doc, charts.marketGrowthChart);

  // 3. Competitor Analysis
  doc.addPage();
  template.addSectionTitle(doc, "3. Competitor Analysis");
  template.addCompetitors(doc, data.competitors);
  template.addChartImage(doc, charts.pricingChart);

  // 4. Customer Sentiment
  doc.addPage();
  template.addSectionTitle(doc, "4. Customer Sentiment Analysis");
  template.addParagraph(doc, data.customerSentiment?.summary);
  doc.font("Helvetica-Bold").fontSize(12).text("What customers like:");
  doc.font("Helvetica");
  template.addBulletList(doc, data.customerSentiment?.positiveThemes);
  doc.font("Helvetica-Bold").fontSize(12).text("What customers complain about:");
  doc.font("Helvetica");
  template.addBulletList(doc, data.customerSentiment?.negativeThemes);
  template.addChartImage(doc, charts.sentimentChart, { width: 400, height: 260 });

  // 5. SWOT
  doc.addPage();
  template.addSectionTitle(doc, "5. SWOT Analysis");
  template.addSWOT(doc, data.swot);

  // 6. Recommendations
  doc.addPage();
  template.addSectionTitle(doc, "6. Strategic Recommendations");
  template.addBulletList(doc, data.recommendations);

  // 7. Sources
  doc.addPage();
  template.addSectionTitle(doc, "7. Sources");
  template.addSources(doc, data.sources);

  template.addPageNumbers(doc);
  doc.end();

  return filePath;
}

module.exports = { generatePDF };
