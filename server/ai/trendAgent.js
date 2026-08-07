// server/ai/trendAgent.js

import { askGemini } from "./gemini.js";
import { trendPrompt } from "./prompts.js";
import { mockTrends } from "./mockData.js";

export async function trendAgent(startupIdea) {
  try {
    console.log("📈 Trend Agent started");

    const result = await askGemini(
      trendPrompt(startupIdea)
    );

    console.log("✅ Trend Agent completed");

    return result.trends || [];
  } catch (error) {
    console.error("Trend Agent failed:", error.message);
    console.log("⚠️ Using mock trends.");

    return mockTrends;
  }
}