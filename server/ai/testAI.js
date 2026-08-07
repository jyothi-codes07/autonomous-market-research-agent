// server/ai/testAI.js

import "dotenv/config";
import { generateMarketResearch } from "./orchestrator.js";

async function testAI() {
  try {
    const report = await generateMarketResearch(
      "AI fitness app"
    );

    console.log("\nFINAL REPORT:\n");

    console.log(
      JSON.stringify(report, null, 2)
    );
  } catch (error) {
    console.error("AI test failed:", error);
  }
}

testAI();