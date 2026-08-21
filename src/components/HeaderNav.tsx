import React from "react";
import { UserProfile } from "../types";
import { Flame, Star, Sparkles, User, Award, MessageSquare, LayoutDashboard } from "lucide-react";

interface HeaderNavProps {
  profile: UserProfile;
  activeTab: "dashboard" | "confidence" | "speak" | "rewards" | "profile";
  setActiveTab: (tab: "dashboard" | "confidence" | "speak" | "rewards" | "profile") => void;
  onQuickStart: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  profile,
  activeTab,
  setActiveTab,
  onQuickStart,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#1A1C1E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab("dashboard")}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-[#4A7C59] text-white flex items-center justify-center font-bold text-xs shadow-2xs group-hover:bg-[#3d674a] transition-colors">
            SU
          </div>
          <div>
            <span className="text-lg font-extrabold tracking-tight uppercase text-[#1A1C1E] group-hover:text-[#4A7C59] transition-colors">
              Speak Up
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] font-bold uppercase tracking-widest opacity-40 border-l border-[#1A1C1E]/10 pl-2">
              AI Speaking Coach
            </span>
          </div>
        </div>

        {/* Navigation Tabs - Desktop */}
        <nav className="hidden md:flex items-center gap-6 text-[11px] font-semibold uppercase tracking-widest">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`transition-all ${
              activeTab === "dashboard"
                ? "text-[#4A7C59] font-bold border-b-2 border-[#4A7C59] pb-0.5"
                : "text-[#1A1C1E]/70 hover:text-[#1A1C1E]"
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("confidence")}
            className={`transition-all flex items-center gap-1 ${
              activeTab === "confidence"
                ? "text-[#4A7C59] font-bold border-b-2 border-[#4A7C59] pb-0.5"
                : "text-[#1A1C1E]/70 hover:text-[#1A1C1E]"
            }`}
          >
            <span>Speak with Confidence</span>
            <span className="text-xs">🎤</span>
          </button>
          <button
            onClick={() => setActiveTab("speak")}
            className={`transition-all ${
              activeTab === "speak"
                ? "text-[#4A7C59] font-bold border-b-2 border-[#4A7C59] pb-0.5"
                : "text-[#1A1C1E]/70 hover:text-[#1A1C1E]"
            }`}
          >
            Practice Paths
          </button>
          <button
            onClick={() => setActiveTab("rewards")}
            className={`transition-all ${
              activeTab === "rewards"
                ? "text-[#4A7C59] font-bold border-b-2 border-[#4A7C59] pb-0.5"
                : "text-[#1A1C1E]/70 hover:text-[#1A1C1E]"
            }`}
          >
            Rewards & Garden
          </button>
          <button
            onClick={() => setActiveTab("profile")}
            className={`transition-all ${
              activeTab === "profile"
                ? "text-[#4A7C59] font-bold border-b-2 border-[#4A7C59] pb-0.5"
                : "text-[#1A1C1E]/70 hover:text-[#1A1C1E]"
            }`}
          >
            Profile
          </button>
        </nav>

        {/* User Stats Chips */}
        <div className="flex items-center gap-3">
          {/* Streak */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1C1E]/5 border border-[#1A1C1E]/10 text-[#1A1C1E] text-xs font-bold uppercase tracking-wider">
            <span className="text-sm">🔥</span>
            <span>{profile.streak} DAY STREAK</span>
          </div>

          {/* XP */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4A7C59]/10 border border-[#4A7C59]/20 text-[#4A7C59] text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-[#4A7C59]" />
            <span>{profile.totalXP.toLocaleString()} XP</span>
          </div>

          {/* Quick Start Button */}
          <button
            onClick={onQuickStart}
            className="hidden sm:flex items-center gap-2 bg-[#1A1C1E] hover:bg-[#2d3034] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#4A7C59]" />
            <span>Live Session</span>
          </button>
        </div>
      </div>
    </header>
  );
};

