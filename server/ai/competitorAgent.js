// server/ai/competitorAgent.js

import { askGemini } from "./gemini.js";
import { competitorPrompt } from "./prompts.js";
import { mockCompetitors } from "./mockData.js";

export async function competitorAgent(startupIdea) {
  try {
    console.log("🏢 Competitor Agent started");

    const result = await askGemini(
      competitorPrompt(startupIdea)
    );

    console.log("✅ Competitor Agent completed");

    return result.competitors || [];
  } catch (error) {
    console.error("Competitor Agent failed:", error.message);
    console.log("⚠️ Using mock competitors.");

    return mockCompetitors;
  }
}