// server/ai/recommendationAgent.js

import { askGemini } from "./gemini.js";
import { recommendationPrompt } from "./prompts.js";
import {
  mockRecommendations,
  mockRevenueOpportunities
} from "./mockData.js";

export async function recommendationAgent(
  startupIdea,
  competitors,
  trends,
  swot,
  marketGap
) {
  try {
    console.log("🚀 Recommendation Agent started");

    const result = await askGemini(
      recommendationPrompt(
        startupIdea,
        competitors,
        trends,
        swot,
        marketGap
      )
    );

    console.log("✅ Recommendation Agent completed");

    return result;
  } catch (error) {
    console.error(
      "Recommendation Agent failed:",
      error.message
    );

    console.log("⚠️ Using mock recommendations.");

    return {
      recommendations: mockRecommendations,
      revenueOpportunities: mockRevenueOpportunities
    };
  }
}