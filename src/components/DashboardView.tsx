import React, { useState, useEffect } from "react";
import { UserProfile, LearningPath } from "../types";
import { fetchRecommendation, fetchDailyChallenge } from "../services/geminiService";
import {
  Mic,
  Flame,
  Star,
  Award,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Circle,
  MessageCircle,
  Briefcase,
  Globe,
  Compass,
  RefreshCw,
  Clock,
  Target,
  BookOpen,
  Sprout
} from "lucide-react";

interface DashboardViewProps {
  profile: UserProfile;
  onStartScenario: (path: LearningPath, topic?: string) => void;
  onNavigateToPaths: () => void;
  onNavigateToRewards: () => void;
  onNavigateToConfidence: (subTab?: "table-topics" | "word-of-day" | "garden", prompt?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  onStartScenario,
  onNavigateToPaths,
  onNavigateToRewards,
  onNavigateToConfidence,
}) => {
  const [recommendation, setRecommendation] = useState<{
    recommendationText: string;
    suggestedTopic: string;
    suggestedPath: LearningPath;
  } | null>(null);
  const [loadingRec, setLoadingRec] = useState(false);

  const [dailyChallenge, setDailyChallenge] = useState<{
    title: string;
    prompt: string;
    topic: string;
    xpReward: number;
  } | null>(null);
  const [loadingChallenge, setLoadingChallenge] = useState(false);

  useEffect(() => {
    loadAiRecommendation();
    loadDailyChallenge();
  }, [profile.name]);

  const loadAiRecommendation = async () => {
    setLoadingRec(true);
    try {
      const res = await fetchRecommendation(
        profile.name,
        profile.englishLevel,
        ["café conversation", "job interview", "hotel check-in"]
      );
      setRecommendation(res);
    } catch (err) {
      console.error(err);
      setRecommendation({
        recommendationText:
          "You've been improving your everyday vocabulary. Try a restaurant conversation today to practice speaking naturally.",
        suggestedTopic: "Ordering lunch at Green Café",
        suggestedPath: "situations",
      });
    } finally {
      setLoadingRec(false);
    }
  };

  const loadDailyChallenge = async () => {
    setLoadingChallenge(true);
    try {
      const res = await fetchDailyChallenge(profile.name);
      setDailyChallenge(res);
    } catch (err) {
      console.error(err);
      setDailyChallenge({
        title: "Table Topics Impromptu Challenge",
        prompt: "If you could change one thing about education, what would it be?",
        topic: "Education & Society",
        xpReward: 75,
      });
    } finally {
      setLoadingChallenge(false);
    }
  };

  const wordCompleted = profile.todayStatus?.wordCompleted;
  const tableTopicCompleted = profile.todayStatus?.tableTopicCompleted;

  return (
    <div className="space-y-10 pb-20">
      {/* Editorial Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Section: Main Hero & Quick Start */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#4A7C59] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#4A7C59] animate-pulse"></span>
              Speak Up • AI Speaking Coach
            </div>
            <h1 className="text-5xl sm:text-7xl font-semibold tracking-tighter leading-[0.9] text-[#1A1C1E]">
              Hello, {profile.name} <span className="font-serif italic font-light opacity-60 text-4xl sm:text-5xl">🌱</span>
            </h1>
            <p className="text-xl sm:text-2xl font-serif italic text-[#1A1C1E]/60 mt-3">
              Ready to speak with confidence today?
            </p>
          </div>

          {/* Main Hero CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            <button
              onClick={() => onNavigateToConfidence("table-topics")}
              className="bg-[#1A1C1E] hover:bg-[#2d3034] text-white px-8 py-5 sm:px-9 sm:py-5 rounded-full flex items-center justify-center sm:justify-start gap-4 group transition-all shadow-md cursor-pointer"
            >
              <div className="w-10 h-10 bg-[#4A7C59] rounded-full flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Mic className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest font-bold text-[#4A7C59]">Table Topics 🎤</span>
                <span className="text-base sm:text-lg font-bold uppercase tracking-tight">Speak with Confidence</span>
              </div>
            </button>

            <button
              onClick={() => onNavigateToConfidence("word-of-day")}
              className="border-2 border-[#1A1C1E] hover:bg-[#1A1C1E]/5 text-[#1A1C1E] px-8 py-5 rounded-full flex items-center justify-center sm:justify-start gap-4 transition-all cursor-pointer"
            >
              <div className="w-10 h-10 bg-[#4A7C59]/10 rounded-full flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-[#4A7C59]" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest font-bold opacity-60">Vocabulary 🌱</span>
                <span className="text-base sm:text-lg font-bold uppercase tracking-tight">Word of the Day</span>
              </div>
            </button>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              onClick={() => onNavigateToConfidence("table-topics")}
              className="border border-[#1A1C1E]/10 bg-[#4A7C59]/10 hover:border-[#4A7C59] text-[#1A1C1E] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-2xs flex items-center gap-1.5"
            >
              <span>🎲 Table Topics</span>
            </button>
            <button
              onClick={() => onNavigateToConfidence("word-of-day")}
              className="border border-[#1A1C1E]/10 bg-[#4A7C59]/10 hover:border-[#4A7C59] text-[#1A1C1E] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-2xs flex items-center gap-1.5"
            >
              <span>🌱 Word of the Day</span>
            </button>
            <button
              onClick={() => onStartScenario("conversations")}
              className="border border-[#1A1C1E]/10 bg-white hover:border-[#4A7C59] text-[#1A1C1E] px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-2xs"
            >
              💬 Daily Conversations
            </button>
            <button
              onClick={() => onStartScenario("interviews")}
              className="border border-[#1A1C1E]/10 bg-white hover:border-[#4A7C59] text-[#1A1C1E] px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-2xs"
            >
              💼 Interview Practice
            </button>
          </div>

          {/* Learning Paths Section */}
          <section className="pt-4">
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]">Learning Paths</h3>
              <button
                onClick={onNavigateToPaths}
                className="text-[10px] font-medium opacity-50 hover:opacity-100 uppercase tracking-widest transition-opacity"
              >
                View All Paths →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Path Card 1 */}
              <div
                onClick={() => onStartScenario("conversations")}
                className="border border-[#1A1C1E]/10 p-5 rounded-2xl bg-white hover:border-[#4A7C59] transition-colors cursor-pointer shadow-2xs group flex flex-col justify-between"
              >
                <div>
                  <span className="block text-[10px] font-bold opacity-40 uppercase mb-2">Daily</span>
                  <h4 className="text-lg font-bold mb-3 leading-tight text-[#1A1C1E] group-hover:text-[#4A7C59] transition-colors">
                    Daily<br />Conversations
                  </h4>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <div className="flex-1 h-[2px] bg-[#1A1C1E]/5">
                    <div className="h-full bg-[#4A7C59]" style={{ width: "70%" }}></div>
                  </div>
                  <span className="text-[10px] font-bold">70%</span>
                </div>
              </div>

              {/* Path Card 2 */}
              <div
                onClick={() => onStartScenario("interviews")}
                className="border border-[#1A1C1E]/10 p-5 rounded-2xl bg-white hover:border-[#4A7C59] transition-colors cursor-pointer shadow-2xs group flex flex-col justify-between"
              >
                <div>
                  <span className="block text-[10px] font-bold opacity-40 uppercase mb-2">Professional</span>
                  <h4 className="text-lg font-bold mb-3 leading-tight text-[#1A1C1E] group-hover:text-[#4A7C59] transition-colors">
                    Interview<br />Practice
                  </h4>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <div className="flex-1 h-[2px] bg-[#1A1C1E]/5">
                    <div className="h-full bg-[#4A7C59]" style={{ width: "42%" }}></div>
                  </div>
                  <span className="text-[10px] font-bold">42%</span>
                </div>
              </div>

              {/* Path Card 3 */}
              <div
                onClick={() => onStartScenario("situations")}
                className="border border-[#1A1C1E]/10 p-5 rounded-2xl bg-white hover:border-[#4A7C59] transition-colors cursor-pointer shadow-2xs group flex flex-col justify-between"
              >
                <div>
                  <span className="block text-[10px] font-bold opacity-40 uppercase mb-2">Travel</span>
                  <h4 className="text-lg font-bold mb-3 leading-tight text-[#1A1C1E] group-hover:text-[#4A7C59] transition-colors">
                    Real-Life<br />Situations
                  </h4>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <div className="flex-1 h-[2px] bg-[#1A1C1E]/5">
                    <div className="h-full bg-[#4A7C59]" style={{ width: "60%" }}></div>
                  </div>
                  <span className="text-[10px] font-bold">60%</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Section: Level Status & Today's Speaking Challenge */}
        <div className="lg:col-span-5 space-y-6">
          {/* Dark Overview Card */}
          <div className="bg-[#1A1C1E] text-white p-7 sm:p-8 rounded-3xl flex flex-col justify-between space-y-6 shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Level {profile.level} Status</span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">{profile.levelTitle}</h3>
              </div>
              <span className="text-2xl">⭐</span>
            </div>

            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-3xl sm:text-4xl font-bold">
                  {profile.totalXP.toLocaleString()} <span className="text-xs font-normal opacity-50 uppercase">XP</span>
                </span>
                <span className="text-[10px] font-bold opacity-60 uppercase">
                  {(250 - (profile.totalXP % 250))} XP TO NEXT LEVEL
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#4A7C59] transition-all duration-500"
                  style={{ width: `${((profile.totalXP % 250) / 250) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Today's Speaking Challenge Card 🎯 */}
          <div className="bg-white border-2 border-[#4A7C59]/30 p-6 sm:p-7 rounded-3xl space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#1A1C1E]/10 pb-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#4A7C59]" />
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1A1C1E]">
                  Today's Speaking Challenge 🎯
                </span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A7C59] bg-[#4A7C59]/10 px-2.5 py-1 rounded-full">
                Toastmasters & Vocabulary
              </span>
            </div>

            {/* Sub Activity 1: Word of the Day */}
            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A7C59]">
                  1. Word of the Day 🌱
                </span>
                {wordCompleted ? (
                  <span className="text-[10px] font-bold text-[#4A7C59] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Completed (+30 XP)
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                    +30 XP Available
                  </span>
                )}
              </div>
              <p className="text-xs font-bold text-[#1A1C1E]">
                "Articulate" — Express ideas clearly
              </p>
              <p className="text-[11px] text-[#1A1C1E]/70 font-serif italic">
                Speak one original sentence using the word "articulate".
              </p>
              <div className="pt-1 flex justify-end">
                <button
                  onClick={() => onNavigateToConfidence("word-of-day")}
                  className="bg-[#4A7C59] hover:bg-[#3d674a] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {wordCompleted ? "Practice Word Again" : "Use This Word 🎙️"}
                </button>
              </div>
            </div>

            {/* Sub Activity 2: Table Topics */}
            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1C1E]/70">
                  2. Table Topics Challenge 🎲
                </span>
                {tableTopicCompleted ? (
                  <span className="text-[10px] font-bold text-[#4A7C59] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Completed (+75 XP)
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    +75 XP Available
                  </span>
                )}
              </div>
              <p className="text-xs font-bold text-[#1A1C1E]">
                {dailyChallenge?.title || "Impromptu Speaking Challenge"}
              </p>
              <p className="text-[11px] text-[#1A1C1E]/70 font-serif italic">
                "{dailyChallenge?.prompt || "If you could change one thing about education, what would it be?"}"
              </p>
              <div className="pt-1 flex justify-end">
                <button
                  onClick={() => onNavigateToConfidence("table-topics", dailyChallenge?.prompt)}
                  className="bg-[#1A1C1E] hover:bg-[#2d3034] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {tableTopicCompleted ? "Try Another Topic 🎲" : "Start Table Topic 🎲"}
                </button>
              </div>
            </div>
          </div>

          {/* Weekly Goals Card */}
          <div className="bg-white border border-[#1A1C1E]/10 p-6 sm:p-7 rounded-3xl space-y-4 shadow-2xs">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]">Weekly Goals</h3>

            <div className="space-y-3">
              {profile.weeklyGoals.map((goal) => (
                <div key={goal.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center shrink-0 ${
                        goal.completed
                          ? "bg-[#4A7C59] text-white"
                          : "border border-[#1A1C1E]/20"
                      }`}
                    >
                      {goal.completed && (
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-xs font-medium ${goal.completed ? "line-through text-[#1A1C1E]/40" : "text-[#1A1C1E]"}`}>
                      {goal.text}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold opacity-30 uppercase">
                    {goal.completed ? "DONE" : "IN PROGRESS"}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#1A1C1E]/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#4A7C59]/10 flex items-center justify-center">
                  <span className="text-xs">🏅</span>
                </div>
                <div>
                  <span className="block text-[9px] font-bold uppercase tracking-widest opacity-40">Recent Unlock</span>
                  <span className="text-xs font-bold uppercase tracking-tight text-[#1A1C1E]">Flame Keeper Badge</span>
                </div>
              </div>
              <button
                onClick={onNavigateToRewards}
                className="text-[10px] font-bold uppercase tracking-wider text-[#4A7C59] hover:underline"
              >
                View Badges
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Sticky / Bottom AI Suggestion Ticker */}
      <footer className="border-t border-[#1A1C1E]/10 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A7C59] shrink-0">AI Suggestion</span>
          <p className="text-sm font-serif italic text-[#1A1C1E]/70">
            "{loadingRec ? "Analyzing your recent progress..." : recommendation?.recommendationText}"
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-1.5 h-1.5 rounded-full bg-[#4A7C59]"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">SPEAKING LIVE</span>
        </div>
      </footer>
    </div>
  );
};
