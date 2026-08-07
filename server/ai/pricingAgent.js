// server/ai/pricingAgent.js

import { askGemini } from "./gemini.js";
import { pricingPrompt } from "./prompts.js";
import { mockPricing } from "./mockData.js";

export async function pricingAgent(startupIdea, competitors) {
  try {
    console.log("💰 Pricing Agent started");

    const result = await askGemini(
      pricingPrompt(startupIdea, competitors)
    );

    console.log("✅ Pricing Agent completed");

    return result;
  } catch (error) {
    console.error("Pricing Agent failed:", error.message);
    console.log("⚠️ Using mock pricing data.");

    return mockPricing;
  }
}