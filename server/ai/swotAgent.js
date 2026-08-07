// server/ai/swotAgent.js

import { askGemini } from "./gemini.js";
import { swotPrompt } from "./prompts.js";
import { mockSwot } from "./mockData.js";

export async function swotAgent(startupIdea, competitors) {
  try {
    console.log("⚔️ SWOT Agent started");

    const result = await askGemini(
      swotPrompt(startupIdea, competitors)
    );

    console.log("✅ SWOT Agent completed");

    return result;
  } catch (error) {
    console.error("SWOT Agent failed:", error.message);
    console.log("⚠️ Using mock SWOT.");

    return mockSwot;
  }
}