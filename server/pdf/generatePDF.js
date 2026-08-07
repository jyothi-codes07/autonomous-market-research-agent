// server/pdf/generatePDF.js

const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

// Read mock report
const report = require("../mock/report.json");

function generatePDF() {

    // Create PDF
    const doc = new PDFDocument({
        margin: 50,
        size: "A4"
    });

    // Save PDF
    doc.pipe(
        fs.createWriteStream(
            path.join(__dirname, "../output/report.pdf")
        )
    );

    // =========================
    // TITLE
    // =========================

    doc
        .fontSize(24)
        .text("Autonomous Market Research Report", {
            align: "center"
        });

    doc.moveDown();

    // =========================
    // Startup Idea
    // =========================

    doc.fontSize(18).text("Startup Idea");
    doc.fontSize(12).text(report.startupIdea);

    doc.moveDown();

    // =========================
    // Executive Summary
    // =========================

    doc.fontSize(18).text("Executive Summary");
    doc.fontSize(12).text(report.executiveSummary);

    doc.moveDown();

    // =========================
    // Competitors
    // =========================

    doc.fontSize(18).text("Competitors");

    report.competitors.forEach(c => {
        doc.fontSize(12).text(`${c.name}  -  $${c.price}/month`);
    });

    doc.moveDown();

    // =========================
    // Customer Reviews
    // =========================

    doc.fontSize(18).text("Customer Reviews");

    doc.fontSize(12).text("Positive:");
    doc.text(report.customerReviews.positive);

    doc.moveDown();

    doc.text("Negative:");
    doc.text(report.customerReviews.negative);

    doc.moveDown();

    // =========================
    // Market Trends
    // =========================

    doc.fontSize(18).text("Market Trends");

    report.marketTrends.forEach(trend => {
        doc.fontSize(12).text("• " + trend);
    });

    doc.moveDown();

    // =========================
    // SWOT
    // =========================

    doc.fontSize(18).text("SWOT Analysis");

    doc.fontSize(12).text("Strengths: " + report.swot.strengths);
    doc.text("Weaknesses: " + report.swot.weaknesses);
    doc.text("Opportunities: " + report.swot.opportunities);
    doc.text("Threats: " + report.swot.threats);

    doc.moveDown();

    // =========================
    // Market Gap
    // =========================

    doc.fontSize(18).text("Market Gap");
    doc.fontSize(12).text(report.marketGap);

    doc.moveDown();

    // =========================
    // Revenue Opportunities
    // =========================

    doc.fontSize(18).text("Revenue Opportunities");

    report.revenueOpportunities.forEach(item => {
        doc.fontSize(12).text("• " + item);
    });

    doc.moveDown();

    // =========================
    // Recommendations
    // =========================

    doc.fontSize(18).text("Recommendations");

    report.recommendations.forEach(item => {
        doc.fontSize(12).text("• " + item);
    });

    // =========================
    // Charts Page
    // =========================

    doc.addPage();

    // TAM Chart

    doc.fontSize(18).text("Market Size Chart");

    doc.image(
        path.join(__dirname, "../output/tam-chart.png"),
        {
            fit: [450, 250],
            align: "center"
        }
    );

    doc.moveDown();

    // Pricing Chart

    doc.fontSize(18).text("Competitor Pricing");

    doc.image(
        path.join(__dirname, "../output/pricing-chart.png"),
        {
            fit: [450, 250],
            align: "center"
        }
    );

    // Finish PDF

    doc.end();

}

module.exports = generatePDF;