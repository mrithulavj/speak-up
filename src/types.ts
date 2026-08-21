export type LearningPath = 'conversations' | 'interviews' | 'situations';

export type EnglishLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface AICharacter {
  name: string;
  role: string;
  avatarBg?: string;
}

export interface Scenario {
  id: string;
  path: LearningPath;
  title: string;
  scenario: string;
  aiCharacter: AICharacter;
  objective: string;
  vocabulary: string[];
  openingMessage: string;
  difficulty: EnglishLevel;
  estimatedMinutes: number;
  progressionPlan?: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  usedVocabulary?: string[];
}

export interface GrammarCorrection {
  original: string;
  improved: string;
  reason: string;
}

export interface SessionEvaluation {
  overallScore: number;
  fluency: number;
  grammar: number;
  vocabulary: number;
  clarity: number;
  confidence: number;
  strengths: string[];
  improvements: GrammarCorrection[];
  encouragement: string;
  recommendedNextLesson: string;
  xpEarned: number;
}

export interface WordGardenItem {
  id: string;
  word: string;
  wordType: string;
  definition: string;
  exampleSentence: string;
  dateLearned: string;
  successfulUses: number;
  masteryStatus: 'New' | 'Practicing' | 'Growing' | 'Mastered';
  usageTip?: string;
}

export interface WordOfTheDay {
  word: string;
  wordType: string;
  definition: string;
  pronunciation: string;
  exampleSentence: string;
  difficulty: EnglishLevel;
  usageTip: string;
  speakingPrompt: string;
}

export interface WordEvaluationResult {
  wordSpoken: boolean;
  wordUsedCorrectly: boolean;
  sentenceMeaningful: boolean;
  sentenceNatural: boolean;
  grammarScore: number;
  clarityScore: number;
  confidenceScore: number;
  feedbackHeadline: string;
  feedbackBody: string;
  correction?: string;
  xpEarned: number;
}

export interface TableTopicPrompt {
  id: string;
  prompt: string;
  topic: string;
  suggestedPoints: string[];
  difficulty: EnglishLevel;
  timeOptions: number[];
}

export interface TableTopicEvaluation {
  overallScore: number;
  durationSeconds: number;
  timeLimitSeconds: number;
  fluency: number;
  clarity: number;
  confidence: number;
  vocabulary: number;
  grammar: number;
  structureOfIdeas: number;
  relevanceToTopic: number;
  useOfExamples: boolean;
  fillerWordsCount: number;
  detectedFillerWords: string[];
  strengths: string[];
  areasToImprove: string[];
  nextChallengeTip: string;
  encouragement: string;
  xpEarned: number;
}

export interface UserProfile {
  name: string;
  level: number;
  levelTitle: string;
  totalXP: number;
  streak: number;
  vocabularyStreak: number;
  lastPracticeDate: string;
  dailyGoalMinutes: number;
  dailyCompletedMinutes: number;
  englishLevel: EnglishLevel;
  unlockedBadges: string[];
  completedSessionsCount: number;
  wordsLearned: string[];
  wordGarden: WordGardenItem[];
  completedTableTopics: string[];
  todayStatus: {
    wordCompleted: boolean;
    tableTopicCompleted: boolean;
  };
  confidenceHistory: { week: string; score: number }[];
  weeklyGoals: { id: string; text: string; completed: boolean }[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface PracticeSessionLog {
  id: string;
  date: string;
  scenarioTitle: string;
  path: LearningPath;
  score: number;
  durationMinutes: number;
  xp: number;
  evaluation: SessionEvaluation;
}

export interface DailyChallenge {
  id: string;
  title: string;
  prompt: string;
  topic: string;
  xpReward: number;
  completed: boolean;
}
