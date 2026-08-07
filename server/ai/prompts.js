// server/ai/prompts.js

export const researchPrompt = (startupIdea) => `
You are a professional market research analyst.

Analyze this startup idea:

"${startupIdea}"

Provide:
1. Executive summary
2. Target customers
3. Market overview
4. Main customer problems
5. Key opportunities

Return valid JSON only using this structure:

{
  "executiveSummary": "",
  "targetAudience": [],
  "marketOverview": "",
  "customerProblems": [],
  "opportunities": []
}

Do not include markdown.
`;

export const competitorPrompt = (startupIdea) => `
You are a competitive intelligence analyst.

Analyze the startup idea:

"${startupIdea}"

Identify 3-5 major competitors or competitor types.

Return valid JSON only:

{
  "competitors": [
    {
      "name": "",
      "description": "",
      "pricing": "",
      "strengths": [],
      "weaknesses": []
    }
  ]
}

Do not include markdown.
`;

export const pricingPrompt = (startupIdea, competitors) => `
You are a pricing strategy analyst.

Startup idea:
"${startupIdea}"

Competitor information:
${JSON.stringify(competitors)}

Analyze competitor pricing and recommend a reasonable starting monthly price.

Return valid JSON only:

{
  "averageCompetitorPrice": 0,
  "lowestCompetitorPrice": 0,
  "highestCompetitorPrice": 0,
  "recommendedMonthlyPrice": 0,
  "reasoning": ""
}

Do not include markdown.
`;

export const reviewPrompt = (startupIdea) => `
You are a customer research analyst.

For the startup idea:

"${startupIdea}"

Identify likely customer sentiment, positive themes, negative themes, and customer complaints based on general market patterns.

Return valid JSON only:

{
  "overallSentiment": "",
  "positiveThemes": [],
  "negativeThemes": [],
  "summary": ""
}

Do not include markdown.
`;

export const trendPrompt = (startupIdea) => `
You are a market trends analyst.

Analyze important trends related to:

"${startupIdea}"

Return valid JSON only:

{
  "trends": [
    {
      "trend": "",
      "impact": "",
      "explanation": ""
    }
  ]
}

Provide 3-5 trends.

Do not include markdown.
`;

export const swotPrompt = (startupIdea, competitors) => `
You are a startup strategy consultant.

Startup idea:
"${startupIdea}"

Competitors:
${JSON.stringify(competitors)}

Create a SWOT analysis.

Return valid JSON only:

{
  "strengths": [],
  "weaknesses": [],
  "opportunities": [],
  "threats": []
}

Do not include markdown.
`;

export const marketGapPrompt = (startupIdea, competitors) => `
You are a product strategy expert.

Startup idea:
"${startupIdea}"

Competitors:
${JSON.stringify(competitors)}

Identify market gaps and unmet customer needs.

Return valid JSON only:

{
  "marketGaps": []
}

Provide 3-5 useful opportunities.

Do not include markdown.
`;

export const marketSizePrompt = (startupIdea) => `
You are a market sizing analyst.

Estimate TAM, SAM and SOM for:

"${startupIdea}"

Use reasonable assumptions and clearly state that these are estimates.

Return valid JSON only:

{
  "tam": 0,
  "sam": 0,
  "som": 0,
  "currency": "USD",
  "assumptions": []
}

Do not present estimates as guaranteed facts.
Do not include markdown.
`;

export const recommendationPrompt = (
  startupIdea,
  competitors,
  trends,
  swot,
  marketGap
) => `
You are a startup advisor.

Startup:
"${startupIdea}"

Competitors:
${JSON.stringify(competitors)}

Trends:
${JSON.stringify(trends)}

SWOT:
${JSON.stringify(swot)}

Market gaps:
${JSON.stringify(marketGap)}

Generate practical recommendations for launching this startup.

Return valid JSON only:

{
  "recommendations": [],
  "revenueOpportunities": []
}

Provide 5 recommendations and 3-5 revenue opportunities.

Do not include markdown.
`;