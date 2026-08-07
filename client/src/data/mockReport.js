// Temporary report data.
// Later this will come from our Express + AI backend.

const mockReport = {
  startupIdea: "AI Fitness App",

  executiveSummary:
    "The AI fitness market is growing rapidly as users look for personalized and affordable digital fitness solutions. An AI-powered fitness application can differentiate itself through personalized recommendations, progress tracking, and intelligent coaching.",

  competitors: [
    {
      name: "Fitbit",
      description: "Fitness tracking and health monitoring platform",
      pricing: "$9.99/month"
    },
    {
      name: "MyFitnessPal",
      description: "Nutrition and fitness tracking application",
      pricing: "$19.99/month"
    },
    {
      name: "Nike Training Club",
      description: "Workout and training application",
      pricing: "Free / Premium"
    }
  ],

  customerReviews: {
    positive: [
      "Users like personalized workout recommendations",
      "Easy progress tracking",
      "Large variety of workouts"
    ],
    negative: [
      "Some premium features are expensive",
      "Users want more personalization"
    ]
  },

  marketTrends: [
    {
      name: "AI Personalization",
      value: 85
    },
    {
      name: "Wearable Integration",
      value: 70
    },
    {
      name: "Home Fitness",
      value: 65
    },
    {
      name: "Virtual Coaching",
      value: 80
    }
  ],

  swot: {
    strengths: [
      "AI-powered personalization",
      "Easy access",
      "Automated recommendations"
    ],
    weaknesses: [
      "New brand",
      "Requires quality training data"
    ],
    opportunities: [
      "Growing digital fitness market",
      "Wearable device integration"
    ],
    threats: [
      "Strong competitors",
      "Changing technology"
    ]
  },

  marketGap:
    "Many fitness applications provide generic recommendations. A major opportunity exists for highly personalized AI coaching that adapts recommendations based on user progress.",

  tamSamSom: {
    tam: "$50 Billion",
    sam: "$15 Billion",
    som: "$1.5 Billion"
  },

  revenueOpportunities: [
    "Monthly premium subscription",
    "Personalized AI coaching",
    "Corporate fitness plans",
    "Premium workout programs"
  ],

  recommendations: [
    "Focus on AI-powered personalization",
    "Provide a free plan to attract users",
    "Integrate wearable devices",
    "Use progress-based recommendations",
    "Offer affordable premium plans"
  ]
};

export default mockReport;