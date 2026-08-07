const mongoose = require("mongoose");

const CompetitorSchema = new mongoose.Schema(
  {
    name: String,
    pricing: String,
    strengths: String,
    weaknesses: String
  },
  { _id: false }
);

const ReportSchema = new mongoose.Schema(
  {
    startupIdea: {
      type: String,
      required: true,
      trim: true
    },
    reportUrl: {
      type: String,
      required: true
    },
    executiveSummary: String,
    marketOverview: String,
    competitors: [CompetitorSchema],
    customerSentiment: {
      summary: String,
      positiveThemes: [String],
      negativeThemes: [String],
      sentimentScores: {
        positive: Number,
        neutral: Number,
        negative: Number
      }
    },
    swot: {
      strengths: [String],
      weaknesses: [String],
      opportunities: [String],
      threats: [String]
    },
    recommendations: [String],
    sources: [String]
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

module.exports = mongoose.model("Report", ReportSchema);
