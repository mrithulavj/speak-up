import React, { useState, useEffect } from "react";
import { UserProfile, Scenario, SessionEvaluation, LearningPath, EnglishLevel, ChatMessage } from "./types";
import { getStoredProfile, saveSessionLog } from "./services/storageService";
import { generateScenario } from "./services/geminiService";
import { HeaderNav } from "./components/HeaderNav";
import { BottomNav } from "./components/BottomNav";
import { DashboardView } from "./components/DashboardView";
import { SpeakWithConfidenceView } from "./components/SpeakWithConfidenceView";
import { LearningPathsView } from "./components/LearningPathsView";
import { SpeakingRoom } from "./components/SpeakingRoom";
import { ResultsView } from "./components/ResultsView";
import { RewardsView } from "./components/RewardsView";
import { ProfileView } from "./components/ProfileView";
import { Loader2, Sparkles } from "lucide-react";

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(getStoredProfile());
  const [activeTab, setActiveTab] = useState<"dashboard" | "confidence" | "speak" | "rewards" | "profile">("dashboard");
  const [confidenceSubTab, setConfidenceSubTab] = useState<"table-topics" | "word-of-day" | "garden">("table-topics");
  const [confidencePrompt, setConfidencePrompt] = useState<string | undefined>(undefined);

  // Speaking session state
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [activeLevel, setActiveLevel] = useState<EnglishLevel>("Intermediate");
  const [isGeneratingScenario, setIsGeneratingScenario] = useState(false);
  const [activeEvaluation, setActiveEvaluation] = useState<SessionEvaluation | null>(null);

  const handleNavigateToConfidence = (subTab?: "table-topics" | "word-of-day" | "garden", prompt?: string) => {
    if (subTab) setConfidenceSubTab(subTab);
    setConfidencePrompt(prompt);
    setActiveTab("confidence");
  };

  const handleStartScenario = async (
    path: LearningPath,
    topic?: string,
    level: EnglishLevel = "Intermediate",
    customInput?: string
  ) => {
    setIsGeneratingScenario(true);
    setActiveLevel(level);
    setActiveEvaluation(null);

    try {
      const scenario = await generateScenario(path, topic, level, customInput);
      setActiveScenario(scenario);
    } catch (err) {
      console.error("Failed to generate scenario", err);
      // Fallback scenario
      setActiveScenario({
        id: "fallback-" + Date.now(),
        path,
        title: topic || "Everyday English Conversation",
        scenario: "You are discussing daily routines and hobbies.",
        aiCharacter: { name: "Maya", role: "AI Language Coach" },
        objective: "Express your opinions clearly and ask one follow-up question.",
        vocabulary: ["recommend", "experience", "opportunity"],
        openingMessage: "Hello! It's great to practice English with you today. What topic would you like to explore?",
        difficulty: level,
        estimatedMinutes: 5,
      });
    } finally {
      setIsGeneratingScenario(false);
    }
  };

  const handleCompleteSession = (evaluation: SessionEvaluation, transcript: ChatMessage[]) => {
    if (!activeScenario) return;

    setActiveEvaluation(evaluation);

    // Save session to localStorage and update profile
    saveSessionLog({
      id: "session-" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      scenarioTitle: activeScenario.title,
      path: activeScenario.path,
      score: evaluation.overallScore,
      durationMinutes: Math.max(3, Math.round(transcript.length * 1.2)),
      xp: evaluation.xpEarned,
      evaluation,
    });

    // Refresh local profile state
    setProfile(getStoredProfile());
  };

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Header Navigation Bar */}
      {!activeScenario && !activeEvaluation && (
        <HeaderNav
          profile={profile}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onQuickStart={() => handleStartScenario("situations", "Ordering lunch at Green Café")}
        />
      )}

      {/* Generating Scenario Loader Overlay */}
      {isGeneratingScenario && (
        <div className="fixed inset-0 z-50 bg-stone-900/90 backdrop-blur-md text-white flex flex-col items-center justify-center p-6 space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-emerald-600 text-white flex items-center justify-center shadow-lg animate-bounce">
            🌱
          </div>
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>Gemini AI is crafting your scenario...</span>
          </div>
          <h2 className="text-xl font-black text-white text-center max-w-sm">
            Generating custom persona, dialogue plan & vocabulary targets...
          </h2>
        </div>
      )}

      {/* Main Content Render Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Full-Screen Speaking Room */}
        {activeScenario && !activeEvaluation ? (
          <SpeakingRoom
            scenario={activeScenario}
            level={activeLevel}
            onExit={() => setActiveScenario(null)}
            onComplete={handleCompleteSession}
          />
        ) : activeEvaluation && activeScenario ? (
          /* Session Results Screen */
          <ResultsView
            evaluation={activeEvaluation}
            scenario={activeScenario}
            onPracticeAgain={() => {
              const currentScenario = activeScenario;
              setActiveEvaluation(null);
              setActiveScenario(currentScenario);
            }}
            onTryAnother={() => {
              setActiveScenario(null);
              setActiveEvaluation(null);
              setActiveTab("speak");
            }}
            onBackToDashboard={() => {
              setActiveScenario(null);
              setActiveEvaluation(null);
              setActiveTab("dashboard");
            }}
          />
        ) : activeTab === "dashboard" ? (
          <DashboardView
            profile={profile}
            onStartScenario={handleStartScenario}
            onNavigateToPaths={() => setActiveTab("speak")}
            onNavigateToRewards={() => setActiveTab("rewards")}
            onNavigateToConfidence={handleNavigateToConfidence}
          />
        ) : activeTab === "confidence" ? (
          <SpeakWithConfidenceView
            profile={profile}
            onProfileUpdate={(updated) => setProfile(updated)}
            defaultSubTab={confidenceSubTab}
            defaultPromptText={confidencePrompt}
          />
        ) : activeTab === "speak" ? (
          <LearningPathsView onStartScenario={handleStartScenario} />
        ) : activeTab === "rewards" ? (
          <RewardsView profile={profile} />
        ) : (
          <ProfileView profile={profile} />
        )}
      </main>

      {/* Bottom Sticky Navigation for Mobile */}
      {!activeScenario && !activeEvaluation && (
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
    </div>
  );
}
