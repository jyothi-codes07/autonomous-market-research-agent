// server/ai/marketGapAgent.js

import { askGemini } from "./gemini.js";
import { marketGapPrompt } from "./prompts.js";
import { mockMarketGap } from "./mockData.js";

export async function marketGapAgent(
  startupIdea,
  competitors
) {
  try {
    console.log("🎯 Market Gap Agent started");

    const result = await askGemini(
      marketGapPrompt(startupIdea, competitors)
    );

    console.log("✅ Market Gap Agent completed");

    return result.marketGaps || [];
  } catch (error) {
    console.error(
      "Market Gap Agent failed:",
      error.message
    );

    console.log("⚠️ Using mock market gaps.");

    return mockMarketGap;
  }
}