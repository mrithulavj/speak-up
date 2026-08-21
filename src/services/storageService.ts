import { UserProfile, Badge, PracticeSessionLog, LearningPath } from "../types";

const PROFILE_KEY = "speakbloom_user_profile";
const SESSIONS_KEY = "speakbloom_session_logs";

export const INITIAL_BADGES: Badge[] = [
  {
    id: "flame_keeper",
    title: "Flame Keeper",
    description: "Maintain a 7-day practice streak",
    icon: "🔥",
    category: "Consistency",
    unlocked: true,
    unlockedAt: "2026-07-28",
  },
  {
    id: "conversation_starter",
    title: "Conversation Starter",
    description: "Complete 10 conversations",
    icon: "💬",
    category: "Practice",
    unlocked: true,
    unlockedAt: "2026-07-29",
  },
  {
    id: "interview_ready",
    title: "Interview Ready",
    description: "Complete 5 job interview simulations",
    icon: "💼",
    category: "Career",
    unlocked: false,
  },
  {
    id: "world_explorer",
    title: "World Explorer",
    description: "Finish 10 real-life situational scenarios",
    icon: "🌍",
    category: "Life Skills",
    unlocked: true,
    unlockedAt: "2026-07-30",
  },
  {
    id: "word_collector",
    title: "Word Collector",
    description: "Learn and use 50+ target vocabulary words",
    icon: "📚",
    category: "Vocabulary",
    unlocked: true,
    unlockedAt: "2026-07-25",
  },
  {
    id: "fearless_voice",
    title: "Fearless Voice",
    description: "Complete a 5-minute speaking session without skipping",
    icon: "🎤",
    category: "Confidence",
    unlocked: true,
    unlockedAt: "2026-07-27",
  },
];

export const INITIAL_PROFILE: UserProfile = {
  name: "Mrithula",
  level: 6,
  levelTitle: "Confident Communicator",
  totalXP: 1240,
  streak: 7,
  vocabularyStreak: 12,
  lastPracticeDate: new Date().toISOString().split("T")[0],
  dailyGoalMinutes: 10,
  dailyCompletedMinutes: 8,
  englishLevel: "Intermediate",
  unlockedBadges: ["flame_keeper", "conversation_starter", "world_explorer", "word_collector", "fearless_voice"],
  completedSessionsCount: 14,
  wordsLearned: ["articulate", "resilient", "concise", "recommend", "ingredient", "available", "opportunity", "collaborate", "perspective", "innovative"],
  wordGarden: [
    {
      id: "wg-1",
      word: "Articulate",
      wordType: "Adjective",
      definition: "Able to express ideas clearly and effectively.",
      exampleSentence: "She gave an articulate explanation during the presentation.",
      dateLearned: "2026-07-31",
      successfulUses: 3,
      masteryStatus: "Mastered",
      usageTip: "Articulate is often used to describe a person, speaker, explanation, or idea."
    },
    {
      id: "wg-2",
      word: "Resilient",
      wordType: "Adjective",
      definition: "Able to withstand or recover quickly from difficult conditions.",
      exampleSentence: "Our team remained resilient during the project deadline.",
      dateLearned: "2026-07-30",
      successfulUses: 2,
      masteryStatus: "Growing",
      usageTip: "Use resilient when describing someone recovering from setbacks."
    },
    {
      id: "wg-3",
      word: "Concise",
      wordType: "Adjective",
      definition: "Giving a lot of information clearly and in a few words.",
      exampleSentence: "Keep your summary brief and concise.",
      dateLearned: "2026-07-29",
      successfulUses: 1,
      masteryStatus: "Practicing",
      usageTip: "Concise is perfect for professional email writing."
    },
    {
      id: "wg-4",
      word: "Collaborate",
      wordType: "Verb",
      definition: "Work jointly on an activity, especially to produce or create something.",
      exampleSentence: "We need to collaborate closely with the design team.",
      dateLearned: "2026-07-28",
      successfulUses: 2,
      masteryStatus: "Growing"
    }
  ],
  completedTableTopics: [
    "If you could change one thing about education, what would it be?",
    "Would you rather work from home or in an office?"
  ],
  todayStatus: {
    wordCompleted: false,
    tableTopicCompleted: false
  },
  confidenceHistory: [
    { week: "Week 1", score: 55 },
    { week: "Week 2", score: 68 },
    { week: "Week 3", score: 76 },
    { week: "Week 4", score: 88 },
  ],
  weeklyGoals: [
    { id: "g1", text: "Complete 3 Conversations", completed: true },
    { id: "g2", text: "10 Minutes Active Speaking Practice", completed: true },
    { id: "g3", text: "Complete 1 Interview Simulation", completed: false },
  ],
};

export const INITIAL_SESSIONS: PracticeSessionLog[] = [
  {
    id: "s-1",
    date: "2026-07-30",
    scenarioTitle: "Hotel Check-In & Room Upgrade",
    path: "situations",
    score: 88,
    durationMinutes: 6,
    xp: 90,
    evaluation: {
      overallScore: 88,
      fluency: 90,
      grammar: 82,
      vocabulary: 88,
      clarity: 92,
      confidence: 91,
      strengths: ["Clear pronunciation", "Polite phrasing", "Fast response time"],
      improvements: [
        {
          original: "I need room with ocean view",
          improved: "I would like a room with an ocean view",
          reason: "Use articles ('a', 'an') with singular countable nouns.",
        },
      ],
      encouragement: "Great job maintaining natural dialogue with the receptionist!",
      recommendedNextLesson: "Calling hotel room service",
      xpEarned: 90,
    },
  },
  {
    id: "s-2",
    date: "2026-07-29",
    scenarioTitle: "Software Developer Technical Intro",
    path: "interviews",
    score: 82,
    durationMinutes: 7,
    xp: 105,
    evaluation: {
      overallScore: 82,
      fluency: 84,
      grammar: 79,
      vocabulary: 86,
      clarity: 85,
      confidence: 88,
      strengths: ["Strong technical vocabulary", "Structure in explaining projects"],
      improvements: [
        {
          original: "I am working on React since 2 years",
          improved: "I have been working with React for 2 years",
          reason: "Use present perfect continuous for ongoing duration.",
        },
      ],
      encouragement: "Impressive explanation of your engineering background!",
      recommendedNextLesson: "Behavioral interview questions",
      xpEarned: 105,
    },
  },
];

export function getStoredProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error("Failed to load stored profile", e);
  }
  return INITIAL_PROFILE;
}

export function saveStoredProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error("Failed to save profile", e);
  }
}

export function getStoredSessions(): PracticeSessionLog[] {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error("Failed to load sessions", e);
  }
  return INITIAL_SESSIONS;
}

export function saveSessionLog(session: PracticeSessionLog): void {
  try {
    const current = getStoredSessions();
    const updated = [session, ...current];
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(updated));

    // Update profile stats
    const profile = getStoredProfile();
    const newXP = profile.totalXP + session.xp;
    const newCompletedCount = profile.completedSessionsCount + 1;
    const newMinutes = Math.min(10, profile.dailyCompletedMinutes + session.durationMinutes);

    // Calculate level progression
    const newLevel = Math.floor(newXP / 250) + 1;
    const levelTitles = [
      "Curious Learner",
      "Conversation Starter",
      "Everyday Speaker",
      "Confident Communicator",
      "Fluent Explorer",
      "English Champion",
    ];
    const levelTitle = levelTitles[Math.min(newLevel - 1, levelTitles.length - 1)];

    const updatedProfile: UserProfile = {
      ...profile,
      totalXP: newXP,
      level: newLevel,
      levelTitle,
      dailyCompletedMinutes: newMinutes,
      completedSessionsCount: newCompletedCount,
    };

    saveStoredProfile(updatedProfile);
  } catch (e) {
    console.error("Failed to save session log", e);
  }
}

export function recordWordOfTheDayMastery(wordObj: {
  word: string;
  wordType: string;
  definition: string;
  exampleSentence: string;
  usageTip?: string;
}, xpEarned: number): UserProfile {
  const profile = getStoredProfile();
  const lowerWord = wordObj.word.toLowerCase();
  
  // Update wordsLearned list if not present
  const updatedWordsLearned = profile.wordsLearned.includes(lowerWord)
    ? profile.wordsLearned
    : [...profile.wordsLearned, lowerWord];

  // Update or add Word Garden item
  const existingIndex = profile.wordGarden.findIndex(
    (w) => w.word.toLowerCase() === lowerWord
  );

  let updatedGarden = [...profile.wordGarden];
  if (existingIndex >= 0) {
    const item = updatedGarden[existingIndex];
    const newUses = item.successfulUses + 1;
    const newStatus: "New" | "Practicing" | "Growing" | "Mastered" =
      newUses >= 3 ? "Mastered" : newUses === 2 ? "Growing" : "Practicing";

    updatedGarden[existingIndex] = {
      ...item,
      successfulUses: newUses,
      masteryStatus: newStatus,
    };
  } else {
    updatedGarden.unshift({
      id: "wg-" + Date.now(),
      word: wordObj.word,
      wordType: wordObj.wordType,
      definition: wordObj.definition,
      exampleSentence: wordObj.exampleSentence,
      dateLearned: new Date().toISOString().split("T")[0],
      successfulUses: 1,
      masteryStatus: "Practicing",
      usageTip: wordObj.usageTip,
    });
  }

  const newTotalXP = profile.totalXP + xpEarned;
  const newLevel = Math.floor(newTotalXP / 250) + 1;
  const levelTitles = [
    "Curious Learner",
    "Conversation Starter",
    "Everyday Speaker",
    "Confident Communicator",
    "Fluent Explorer",
    "English Champion",
  ];
  const levelTitle = levelTitles[Math.min(newLevel - 1, levelTitles.length - 1)];

  const updatedProfile: UserProfile = {
    ...profile,
    totalXP: newTotalXP,
    level: newLevel,
    levelTitle,
    vocabularyStreak: profile.todayStatus?.wordCompleted ? profile.vocabularyStreak : profile.vocabularyStreak + 1,
    wordsLearned: updatedWordsLearned,
    wordGarden: updatedGarden,
    todayStatus: {
      ...profile.todayStatus,
      wordCompleted: true,
    },
  };

  saveStoredProfile(updatedProfile);
  return updatedProfile;
}

export function recordTableTopicCompletion(promptText: string, xpEarned: number): UserProfile {
  const profile = getStoredProfile();

  const completedTopics = profile.completedTableTopics || [];
  const updatedTopics = completedTopics.includes(promptText)
    ? completedTopics
    : [...completedTopics, promptText];

  const newTotalXP = profile.totalXP + xpEarned;
  const newLevel = Math.floor(newTotalXP / 250) + 1;
  const levelTitles = [
    "Curious Learner",
    "Conversation Starter",
    "Everyday Speaker",
    "Confident Communicator",
    "Fluent Explorer",
    "English Champion",
  ];
  const levelTitle = levelTitles[Math.min(newLevel - 1, levelTitles.length - 1)];

  const updatedProfile: UserProfile = {
    ...profile,
    totalXP: newTotalXP,
    level: newLevel,
    levelTitle,
    completedTableTopics: updatedTopics,
    completedSessionsCount: profile.completedSessionsCount + 1,
    todayStatus: {
      ...profile.todayStatus,
      tableTopicCompleted: true,
    },
  };

  saveStoredProfile(updatedProfile);
  return updatedProfile;
}

export function resetStoredData(): void {
  try {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(SESSIONS_KEY);
  } catch (e) {
    console.error(e);
  }
}
