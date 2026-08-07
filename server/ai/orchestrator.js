// server/ai/orchestrator.js

import { researchAgent } from "./researchAgent.js";
import { competitorAgent } from "./competitorAgent.js";
import { pricingAgent } from "./pricingAgent.js";
import { reviewAgent } from "./reviewAgent.js";
import { trendAgent } from "./trendAgent.js";
import { swotAgent } from "./swotAgent.js";
import { marketGapAgent } from "./marketGapAgent.js";
import { marketSizeAgent } from "./marketSizeAgent.js";
import { recommendationAgent } from "./recommendationAgent.js";

/**
 * Runs all market research agents sequentially.
 *
 * The sequential workflow is intentional for the hackathon.
 * It makes the agent progress easy to show in the frontend.
 */
export async function generateMarketResearch(startupIdea) {
  if (!startupIdea || typeof startupIdea !== "string") {
    throw new Error("A valid startup idea is required.");
  }

  const idea = startupIdea.trim();

  if (!idea) {
    throw new Error("Startup idea cannot be empty.");
  }

  console.log("\n=================================");
  console.log("🤖 MARKET RESEARCH STARTED");
  console.log("Startup:", idea);
  console.log("=================================\n");

  // 1. General market research
  const research = await researchAgent(idea);

  // 2. Competitor analysis
  const competitors = await competitorAgent(idea);

  // 3. Pricing analysis
  const pricing = await pricingAgent(
    idea,
    competitors
  );

  // 4. Customer review analysis
  const reviews = await reviewAgent(idea);

  // 5. Market trends
  const trends = await trendAgent(idea);

  // 6. SWOT
  const swot = await swotAgent(
    idea,
    competitors
  );

  // 7. Market gap
  const marketGap = await marketGapAgent(
    idea,
    competitors
  );

  // 8. TAM / SAM / SOM
  const marketSize = await marketSizeAgent(idea);

  // 9. Recommendations
  const recommendations =
    await recommendationAgent(
      idea,
      competitors,
      trends,
      swot,
      marketGap
    );

  // Combine everything into one report.
  const report = {
    startupIdea: idea,

    executiveSummary:
      research.executiveSummary || "",

    targetAudience:
      research.targetAudience || [],

    marketOverview:
      research.marketOverview || "",

    customerProblems:
      research.customerProblems || [],

    competitors,

    pricingAnalysis: pricing,

    customerReviews: reviews,

    marketTrends: trends,

    swotAnalysis: swot,

    marketGap,

    tamSamSom: marketSize,

    revenueOpportunities:
      recommendations.revenueOpportunities || [],

    recommendations:
      recommendations.recommendations || [],

    generatedAt: new Date().toISOString()
  };

  console.log("\n=================================");
  console.log("✅ MARKET RESEARCH COMPLETED");
  console.log("=================================\n");

  return report;
}