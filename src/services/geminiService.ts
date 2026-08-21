import {
  Scenario,
  ChatMessage,
  SessionEvaluation,
  LearningPath,
  EnglishLevel,
  TableTopicPrompt,
  TableTopicEvaluation,
  WordOfTheDay,
  WordEvaluationResult,
} from "../types";

export async function fetchRecommendation(name: string, level: string, recentTopics: string[]) {
  const response = await fetch("/api/recommendation", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, level, recentTopics }),
  });
  if (!response.ok) {
    throw new Error("Failed to fetch recommendation");
  }
  return response.json();
}

export async function generateScenario(
  path: LearningPath,
  topic?: string,
  level: EnglishLevel = "Intermediate",
  customInput?: string
): Promise<Scenario> {
  const response = await fetch("/api/generate-scenario", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path, topic, level, customInput }),
  });
  if (!response.ok) {
    throw new Error("Failed to generate scenario");
  }
  return response.json();
}

export async function sendConversationTurn(
  scenario: Scenario,
  history: ChatMessage[],
  userMessage: string,
  level: EnglishLevel = "Intermediate"
): Promise<{ responseMessage: string; completeScenario: boolean }> {
  const response = await fetch("/api/conversation-turn", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scenario, history, userMessage, level }),
  });
  if (!response.ok) {
    throw new Error("Failed to process conversation turn");
  }
  return response.json();
}

export async function evaluateSession(
  scenario: Scenario,
  history: ChatMessage[],
  level: EnglishLevel = "Intermediate"
): Promise<SessionEvaluation> {
  const response = await fetch("/api/evaluate-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scenario, history, level }),
  });
  if (!response.ok) {
    throw new Error("Failed to evaluate session");
  }
  return response.json();
}

export async function fetchDailyChallenge(name: string) {
  const response = await fetch("/api/daily-challenge", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) {
    throw new Error("Failed to fetch daily challenge");
  }
  return response.json();
}

export async function generateTableTopic(
  level: EnglishLevel = "Intermediate",
  completedTopics: string[] = []
): Promise<TableTopicPrompt> {
  const response = await fetch("/api/generate-table-topic", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ level, completedTopics }),
  });
  if (!response.ok) {
    throw new Error("Failed to generate table topic");
  }
  return response.json();
}

export async function evaluateTableTopic(
  promptText: string,
  speechText: string,
  durationSeconds: number,
  timeLimitSeconds: number,
  level: EnglishLevel = "Intermediate"
): Promise<TableTopicEvaluation> {
  const response = await fetch("/api/evaluate-table-topic", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ promptText, speechText, durationSeconds, timeLimitSeconds, level }),
  });
  if (!response.ok) {
    throw new Error("Failed to evaluate table topic");
  }
  return response.json();
}

export async function generateWordOfTheDay(
  level: EnglishLevel = "Intermediate",
  wordsLearned: string[] = []
): Promise<WordOfTheDay> {
  const response = await fetch("/api/generate-word-of-the-day", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ level, wordsLearned }),
  });
  if (!response.ok) {
    throw new Error("Failed to generate word of the day");
  }
  return response.json();
}

export async function evaluateWordOfTheDay(
  word: string,
  definition: string,
  userSentence: string,
  level: EnglishLevel = "Intermediate"
): Promise<WordEvaluationResult> {
  const response = await fetch("/api/evaluate-word-of-the-day", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ word, definition, userSentence, level }),
  });
  if (!response.ok) {
    throw new Error("Failed to evaluate word of the day");
  }
  return response.json();
}
