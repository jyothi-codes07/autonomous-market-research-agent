// server/ai/marketSizeAgent.js

import { askGemini } from "./gemini.js";
import { marketSizePrompt } from "./prompts.js";
import { mockMarketSize } from "./mockData.js";

export async function marketSizeAgent(startupIdea) {
  try {
    console.log("💵 Market Size Agent started");

    const result = await askGemini(
      marketSizePrompt(startupIdea)
    );

    console.log("✅ Market Size Agent completed");

    return result;
  } catch (error) {
    console.error(
      "Market Size Agent failed:",
      error.message
    );

    console.log("⚠️ Using mock market size.");

    return mockMarketSize;
  }
}