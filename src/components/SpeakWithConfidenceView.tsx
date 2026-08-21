import React, { useState } from "react";
import { UserProfile } from "../types";
import { TableTopicsView } from "./TableTopicsView";
import { WordOfTheDayView } from "./WordOfTheDayView";
import { WordGardenView } from "./WordGardenView";
import { Mic, BookOpen, Sprout, Sparkles } from "lucide-react";

interface SpeakWithConfidenceViewProps {
  profile: UserProfile;
  onProfileUpdate: (updatedProfile: UserProfile) => void;
  defaultSubTab?: "table-topics" | "word-of-day" | "garden";
  defaultPromptText?: string;
}

export const SpeakWithConfidenceView: React.FC<SpeakWithConfidenceViewProps> = ({
  profile,
  onProfileUpdate,
  defaultSubTab = "table-topics",
  defaultPromptText,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"table-topics" | "word-of-day" | "garden">(
    defaultSubTab
  );

  return (
    <div className="space-y-8 pb-16">
      {/* Top Section Header */}
      <div className="border-b border-[#1A1C1E]/10 pb-6 space-y-3">
        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#4A7C59]">
          <span className="w-2 h-2 rounded-full bg-[#4A7C59] animate-pulse"></span>
          Toastmasters & Vocabulary Engine
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#1A1C1E] flex items-center gap-3">
          <span>Speak with Confidence</span>
          <span className="text-3xl sm:text-5xl">🎤</span>
        </h1>

        <p className="text-lg sm:text-xl font-serif italic text-[#1A1C1E]/70 max-w-2xl">
          "Think on your feet, build your vocabulary, and speak with confidence."
        </p>

        {/* Sub Navigation Bar */}
        <div className="flex flex-wrap gap-2 pt-4">
          <button
            onClick={() => setActiveSubTab("table-topics")}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
              activeSubTab === "table-topics"
                ? "bg-[#1A1C1E] text-white shadow-md"
                : "bg-white text-[#1A1C1E] border border-[#1A1C1E]/10 hover:border-[#4A7C59]"
            }`}
          >
            <Mic className="w-4 h-4 text-[#4A7C59]" />
            <span>Table Topics 🎲</span>
          </button>

          <button
            onClick={() => setActiveSubTab("word-of-day")}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
              activeSubTab === "word-of-day"
                ? "bg-[#1A1C1E] text-white shadow-md"
                : "bg-white text-[#1A1C1E] border border-[#1A1C1E]/10 hover:border-[#4A7C59]"
            }`}
          >
            <BookOpen className="w-4 h-4 text-[#4A7C59]" />
            <span>Word of the Day 🌱</span>
          </button>

          <button
            onClick={() => setActiveSubTab("garden")}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
              activeSubTab === "garden"
                ? "bg-[#1A1C1E] text-white shadow-md"
                : "bg-white text-[#1A1C1E] border border-[#1A1C1E]/10 hover:border-[#4A7C59]"
            }`}
          >
            <Sprout className="w-4 h-4 text-[#4A7C59]" />
            <span>My Word Garden 🌱 ({profile.wordGarden?.length || 4})</span>
          </button>
        </div>
      </div>

      {/* View Content */}
      {activeSubTab === "table-topics" && (
        <TableTopicsView
          profile={profile}
          onProfileUpdate={onProfileUpdate}
          defaultPromptText={defaultPromptText}
        />
      )}

      {activeSubTab === "word-of-day" && (
        <WordOfTheDayView
          profile={profile}
          onProfileUpdate={onProfileUpdate}
          onNavigateToGarden={() => setActiveSubTab("garden")}
        />
      )}

      {activeSubTab === "garden" && (
        <WordGardenView profile={profile} />
      )}
    </div>
  );
};
