// server/ai/mockData.js

// Mock data is used when:
// 1. Gemini API is unavailable
// 2. We are developing locally
// 3. We want a guaranteed working hackathon demo

export const mockResearch = {
  executiveSummary:
    "The AI fitness market is growing because users increasingly want personalized and convenient health experiences. An AI fitness app can differentiate itself through personalized coaching, adaptive workout plans, and affordable subscription pricing.",

  targetAudience: [
    "Young professionals",
    "Fitness beginners",
    "Home workout users",
    "People looking for personalized coaching"
  ],

  marketOverview:
    "The market contains established fitness applications, wearable integrations, digital coaching products, and AI-powered wellness platforms."
};

export const mockCompetitors = [
  {
    name: "FitApp Pro",
    description: "Digital fitness platform with guided workouts.",
    pricing: "$9.99/month",
    strengths: ["Large workout library", "Established brand"],
    weaknesses: ["Limited personalization"]
  },
  {
    name: "CoachAI",
    description: "AI-powered personal fitness coaching application.",
    pricing: "$14.99/month",
    strengths: ["AI coaching", "Personalized plans"],
    weaknesses: ["Higher price"]
  },
  {
    name: "HomeFit",
    description: "Home workout and fitness tracking application.",
    pricing: "$7.99/month",
    strengths: ["Affordable", "Simple user experience"],
    weaknesses: ["Limited AI capabilities"]
  }
];

export const mockPricing = {
  averageCompetitorPrice: 10.99,
  lowestCompetitorPrice: 7.99,
  highestCompetitorPrice: 14.99,
  recommendedMonthlyPrice: 8.99,
  reasoning:
    "A price of $8.99/month positions the product below premium AI coaching competitors while maintaining room for subscription revenue."
};

export const mockReviews = {
  overallSentiment: "Mostly positive",
  positiveThemes: [
    "Personalized workouts",
    "Convenience",
    "Progress tracking"
  ],
  negativeThemes: [
    "Expensive subscriptions",
    "Repetitive workouts",
    "Limited personalization"
  ],
  summary:
    "Users value convenience and personalization but frequently complain about expensive subscriptions and repetitive experiences."
};

export const mockTrends = [
  {
    trend: "AI-powered personalization",
    impact: "High",
    explanation:
      "Users increasingly expect applications to adapt recommendations to their individual goals."
  },
  {
    trend: "Home fitness",
    impact: "High",
    explanation:
      "Convenient fitness experiences remain attractive to users who prefer exercising at home."
  },
  {
    trend: "Wearable integration",
    impact: "Medium",
    explanation:
      "Fitness applications increasingly use wearable data to personalize recommendations."
  }
];

export const mockSwot = {
  strengths: [
    "AI personalization",
    "Low marginal cost of digital coaching",
    "Convenient mobile experience"
  ],
  weaknesses: [
    "New brand",
    "Dependence on AI quality",
    "Limited initial customer data"
  ],
  opportunities: [
    "Wearable integrations",
    "Corporate wellness",
    "Premium coaching"
  ],
  threats: [
    "Large established competitors",
    "Rapidly changing AI technology",
    "Customer acquisition costs"
  ]
};

export const mockMarketGap = [
  "Affordable AI coaching for beginners",
  "More adaptive workout plans",
  "Better combination of AI coaching and wearable data",
  "Personalized plans without expensive personal trainers"
];

export const mockMarketSize = {
  tam: 5000000000,
  sam: 1000000000,
  som: 50000000,
  currency: "USD",
  assumptions: [
    "Estimated global digital fitness opportunity",
    "Serviceable segment focused on AI-powered fitness",
    "Initial obtainable segment for a startup"
  ]
};

export const mockRecommendations = [
  "Launch with an affordable monthly subscription.",
  "Focus initially on beginner and intermediate fitness users.",
  "Use AI to dynamically adapt workout plans.",
  "Integrate wearable data as a premium feature.",
  "Differentiate through personalized coaching rather than a large workout library."
];

export const mockRevenueOpportunities = [
  "Monthly subscription",
  "Annual subscription",
  "Premium AI coaching",
  "Corporate wellness plans",
  "Wearable integration premium features"
];