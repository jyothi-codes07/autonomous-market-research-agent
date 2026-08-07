// server/ai/reviewAgent.js

import { askGemini } from "./gemini.js";
import { reviewPrompt } from "./prompts.js";
import { mockReviews } from "./mockData.js";

export async function reviewAgent(startupIdea) {
  try {
    console.log("⭐ Review Agent started");

    const result = await askGemini(
      reviewPrompt(startupIdea)
    );

    console.log("✅ Review Agent completed");

    return result;
  } catch (error) {
    console.error("Review Agent failed:", error.message);
    console.log("⚠️ Using mock review data.");

    return mockReviews;
  }
}