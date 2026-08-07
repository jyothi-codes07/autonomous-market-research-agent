const { COLORS, FONTS, SIZES } = require("./styles");

function addCoverPage(doc, data) {
  doc.fontSize(SIZES.title).fillColor(COLORS.heading).font(FONTS.bold)
    .text("Market Research Report", { align: "center" });
  doc.moveDown(0.5);
  doc.fontSize(16).fillColor(COLORS.accent).font(FONTS.regular)
    .text(data.startupIdea, { align: "center" });
  doc.moveDown(2);
  doc.fontSize(SIZES.small).fillColor(COLORS.muted)
    .text(`Generated on ${new Date().toLocaleDateString()}`, { align: "center" });
  doc.text("Autonomous Market Research Agent", { align: "center" });
}

function addSectionTitle(doc, title) {
  doc.moveDown(1);
  doc.fontSize(SIZES.sectionTitle).fillColor(COLORS.heading).font(FONTS.bold).text(title);
  doc.moveDown(0.3);
  doc.strokeColor(COLORS.accent).lineWidth(2)
    .moveTo(doc.x, doc.y).lineTo(doc.x + 100, doc.y).stroke();
  doc.moveDown(0.5);
  doc.font(FONTS.regular).fillColor(COLORS.heading).fontSize(SIZES.body);
}

function addParagraph(doc, text) {
  doc.fontSize(SIZES.body).fillColor(COLORS.body).text(text || "", { align: "left", lineGap: 4 });
  doc.moveDown(0.5);
}

function addBulletList(doc, items = []) {
  items.forEach((item) => {
    doc.fontSize(SIZES.body).fillColor(COLORS.body).text(`•  ${item}`, { lineGap: 3 });
  });
  doc.moveDown(0.5);
}

function addChartImage(doc, imageBuffer, { width = 480, height = 280 } = {}) {
  if (!imageBuffer) return;
  doc.moveDown(0.5);
  doc.image(imageBuffer, { fit: [width, height], align: "center" });
}

function addCompetitors(doc, competitors = []) {
  competitors.forEach((c, i) => {
    doc.fontSize(SIZES.subheading).fillColor(COLORS.heading).font(FONTS.bold).text(`${i + 1}. ${c.name}`);
    doc.font(FONTS.regular).fontSize(SIZES.body).fillColor(COLORS.body);
    doc.text(`Pricing: ${c.pricing}`);
    doc.text(`Strengths: ${c.strengths}`);
    doc.text(`Weaknesses: ${c.weaknesses}`);
    doc.moveDown(0.6);
  });
}

function addSWOT(doc, swot = {}) {
  const block = (label, items) => {
    doc.font(FONTS.bold).fontSize(SIZES.subheading).fillColor(COLORS.heading).text(label);
    doc.font(FONTS.regular);
    addBulletList(doc, items || []);
  };
  block("Strengths", swot.strengths);
  block("Weaknesses", swot.weaknesses);
  block("Opportunities", swot.opportunities);
  block("Threats", swot.threats);
}

function addSources(doc, sources = []) {
  sources.forEach((s) => {
    doc.fontSize(SIZES.small).fillColor(COLORS.link).text(s, { link: s, underline: true });
    doc.moveDown(0.2);
  });
}

function addPageNumbers(doc) {
  const range = doc.bufferedPageRange();
  for (let i = 0; i < range.count; i++) {
    doc.switchToPage(i);
    doc.fontSize(SIZES.small).fillColor(COLORS.muted)
      .text(`Page ${i + 1} of ${range.count}`, 0, doc.page.height - 40, { align: "center" });
  }
}

module.exports = {
  addCoverPage,
  addSectionTitle,
  addParagraph,
  addBulletList,
  addChartImage,
  addCompetitors,
  addSWOT,
  addSources,
  addPageNumbers
};
