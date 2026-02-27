const { cleanText } = require('../utils/textCleaner');

// 1. HARD NEGATIVE FILTER (Strict Rejection)
const BLOCK_WORDS = [
  "killed", "death", "dies", "died", "murder", "murdered",
  "rape", "raped", "terror", "terrorist",
  "violence", "violent", "explosion",
  "suicide", "arrested", "fraud", "corruption",
  "war", "conflict", "bomb", "shooting", "abuse"
];

// Context-aware blocking: Check for negative contexts
const containsBlockedWords = (text) => {
  const lowerText = text.toLowerCase();
  
  // Direct block words check
  const hasBlockWord = BLOCK_WORDS.some(word => lowerText.includes(word));
  if (hasBlockWord) return true;
  
  // Context-aware checks for words that have positive sports meanings
  // Only block "attack" in violent contexts, not sports contexts
  if (lowerText.includes("attack")) {
    const negativeAttackContext = /terror.*attack|attack.*kill|violent.*attack|armed.*attack|deadly.*attack/i.test(text);
    if (negativeAttackContext) return true;
  }
  
  // Only block "crash" in accident contexts, not sports/market contexts
  if (lowerText.includes("crash")) {
    const negativeCrashContext = /car.*crash|plane.*crash|fatal.*crash|deadly.*crash|accident.*crash/i.test(text);
    if (negativeCrashContext) return true;
  }
  
  // Only block "assault" in crime contexts, not sports assault (attacking play)
  if (lowerText.includes("assault")) {
    const negativeAssaultContext = /sexual.*assault|physical.*assault|assault.*victim|assault.*charge/i.test(text);
    if (negativeAssaultContext) return true;
  }
  
  return false;
};

// 2. POSITIVE SCORING SYSTEM
const POSITIVE_WORDS = {
  strong: [
    "won", "award", "victory", "success",
    "milestone", "record", "achievement",
    "breakthrough", "triumph", "miracle", "hero",
    "champion", "championship", "medal", "trophy",
    "gold", "silver", "bronze", "first place", "winner"
  ],
  medium: [
    "improved", "growth", "benefit",
    "support", "helped", "launched",
    "recover", "saved", "rescue", "better", "progress",
    "defeated", "beat", "scored", "victory", "winning"
  ],
  mild: [
    "initiative", "program", "effort",
    "encouraging", "development", "hope", "future", "plan",
    "team", "player", "athlete", "game", "match"
  ]
};

const calculatePositivityScore = (text) => {
  let score = 0;
  const lowerText = text.toLowerCase();

  POSITIVE_WORDS.strong.forEach(w => {
    if (lowerText.includes(w)) score += 3;
  });

  POSITIVE_WORDS.medium.forEach(w => {
    if (lowerText.includes(w)) score += 2;
  });

  POSITIVE_WORDS.mild.forEach(w => {
    if (lowerText.includes(w)) score += 1;
  });

  return score;
};

// 3. ACCEPTANCE THRESHOLD
const isPositiveNews = (article) => {
  const { title, description, content } = article;

  // Combine text for analysis (Step 2)
  const fullText = `${title || ''} ${description || ''} ${content || ''}`;

  // Step 3: Clean text (implicitly handled during check, but nice to be explicit if creating cleaned var)
  const cleanedText = cleanText(fullText);

  // Step 4: Hard Negative Filter
  if (containsBlockedWords(cleanedText)) {
    return false; // REJECT
  }

  // Step 5: Positive Scoring
  const score = calculatePositivityScore(cleanedText);

  // Acceptance Threshold - lowered to 2 to allow more positive news
  return score >= 2; // ACCEPT if score >= 2
};

module.exports = {
  containsBlockedWords,
  calculatePositivityScore,
  isPositiveNews,
};
