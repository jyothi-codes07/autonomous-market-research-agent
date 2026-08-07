// server/ai/researchAgent.js

import { askGemini } from "./gemini.js";
import { researchPrompt } from "./prompts.js";
import { mockResearch } from "./mockData.js";

export async function researchAgent(startupIdea) {
  try {
    console.log("🔎 Research Agent started");

    const result = await askGemini(
      researchPrompt(startupIdea)
    );

    console.log("✅ Research Agent completed");

    return result;
  } catch (error) {
    console.error("Research Agent failed:", error.message);
    console.log("⚠️ Using mock research data.");

    return mockResearch;
  }
}