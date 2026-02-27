const CATEGORY_MAP = {
  "Sports": {
    strong: [
      "olympic", "world cup", "championship", "tournament", "medal", 
      "trophy", "champion", "world record", "gold medal", "silver medal",
      "bronze medal", "athlete of the year", "mvp", "super bowl", "world series",
      "champions league", "premier league", "nfl", "nba", "fifa"
    ],
    medium: [
      "won", "victory", "triumph", "defeated", "first place", "podium",
      "league", "match", "game", "competition", "finals", "semi-finals",
      "athlete", "player", "team", "sport", "score", "goal", "run", "basket",
      "playoff", "bowl", "cup", "win", "beat", "title"
    ],
    mild: [
      "cricket", "football", "soccer", "basketball", "tennis", "baseball",
      "volleyball", "badminton", "swimming", "athletics", "track", "field",
      "gym", "fitness training", "marathon", "racing", "boxing", "wrestling",
      "nfl", "nba", "mlb", "nhl", "ufc", "wwe", "coach", "draft", "season"
    ]
  },

  "Health": {
    strong: [
      "cured", "breakthrough treatment", "medical breakthrough", "life-saving",
      "recovery success", "vaccine developed", "disease eradicated", "miracle recovery",
      "successful surgery", "health breakthrough"
    ],
    medium: [
      "recovery", "treatment", "healthcare", "wellness", "health improvement",
      "medical", "therapy", "rehabilitation", "healing", "patient recovered",
      "health initiative", "fitness", "medicine", "hospital success", "clinic"
    ],
    mild: [
      "mental health", "physical health", "nutrition", "diet", "exercise",
      "wellbeing", "healthy lifestyle", "preventive care", "health awareness",
      "medical research", "pharmaceutical", "doctor", "nurse", "healthcare worker"
    ]
  },

  "Environment": {
    strong: [
      "climate solution", "renewable energy breakthrough", "conservation success",
      "species saved", "reforestation", "zero emission", "carbon neutral",
      "environmental breakthrough", "green revolution", "sustainability milestone"
    ],
    medium: [
      "environment", "climate", "renewable", "solar power", "wind energy",
      "conservation", "wildlife protection", "green energy", "eco-friendly",
      "sustainable", "recycling", "clean energy", "biodiversity", "ecosystem"
    ],
    mild: [
      "forest", "ocean", "nature", "wildlife", "animals", "pollution reduction",
      "green", "eco", "environmental", "natural resources", "water conservation",
      "air quality", "carbon", "emissions", "planet", "earth"
    ]
  },

  "Education": {
    strong: [
      "scholarship awarded", "academic breakthrough", "education reform",
      "literacy milestone", "graduation record", "research breakthrough",
      "educational achievement", "top university", "academic excellence"
    ],
    medium: [
      "student", "school", "college", "university", "education", "learning",
      "teacher", "scholarship", "graduate", "academic", "study", "research",
      "classroom", "educational program", "training", "skills development"
    ],
    mild: [
      "educational", "academy", "curriculum", "degree", "diploma", "course",
      "lecture", "professor", "tutor", "exam", "test", "learning initiative",
      "online learning", "e-learning", "knowledge", "literacy"
    ]
  },

  "Community": {
    strong: [
      "community transformed", "volunteers saved", "charity milestone",
      "fundraiser success", "community initiative", "social impact",
      "humanitarian award", "community hero", "lives changed"
    ],
    medium: [
      "community", "volunteers", "charity", "donation", "fundraiser",
      "ngo", "non-profit", "helped", "support", "援助", "assistance",
      "local initiative", "neighborhood", "social service", "outreach"
    ],
    mild: [
      "local", "neighbors", "social", "people", "public service",
      "volunteer work", "community service", "help", "aid", "support group",
      "grassroots", "civic", "humanitarian", "philanthropy"
    ]
  },

  "Innovation": {
    strong: [
      "breakthrough technology", "innovation award", "revolutionary",
      "world first", "patent", "invention", "game-changing", "cutting-edge",
      "technological breakthrough", "startup unicorn", "ai breakthrough",
      "pioneering", "groundbreaking technology"
    ],
    medium: [
      "innovation", "technology breakthrough", "startup success", "tech innovation", 
      "artificial intelligence", "machine learning", "developed breakthrough",
      "invention award", "science discovery", "research breakthrough",
      "prototype launched", "app launched", "software innovation", "digital breakthrough",
      "algorithm breakthrough", "revolutionizes"
    ],
    mild: [
      "tech", "ai", "technological", "innovative", "scientific", "automation", "robotics",
      "blockchain", "cryptocurrency", "algorithm", "coding innovation",
      "programming", "startup", "development"
    ]
  }
};

// Weighted scoring system for accurate categorization
const detectCategory = (text) => {
  const lowerText = text.toLowerCase();
  const scores = {};

  // Initialize scores for all categories
  for (const category in CATEGORY_MAP) {
    scores[category] = 0;
  }

  // Calculate weighted scores for each category
  for (const category in CATEGORY_MAP) {
    const keywords = CATEGORY_MAP[category];

    // Strong keywords: 5 points each
    keywords.strong.forEach(keyword => {
      if (lowerText.includes(keyword.toLowerCase())) {
        scores[category] += 5;
      }
    });

    // Medium keywords: 3 points each
    keywords.medium.forEach(keyword => {
      if (lowerText.includes(keyword.toLowerCase())) {
        scores[category] += 3;
      }
    });

    // Mild keywords: 1 point each
    keywords.mild.forEach(keyword => {
      if (lowerText.includes(keyword.toLowerCase())) {
        scores[category] += 1;
      }
    });
  }

  // Find category with highest score
  let maxScore = 0;
  let bestCategory = "Other";

  for (const category in scores) {
    if (scores[category] > maxScore) {
      maxScore = scores[category];
      bestCategory = category;
    }
  }

  // Require minimum score of 3 to assign a category
  // Lower threshold allows more articles through while still maintaining relevance
  return maxScore >= 3 ? bestCategory : "Other";
};

module.exports = {
  detectCategory,
  categoryKeywords: CATEGORY_MAP // Export for reference if needed
};
