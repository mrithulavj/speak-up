import React, { useState } from "react";
import { UserProfile, Badge } from "../types";
import { INITIAL_BADGES } from "../services/storageService";
import { Award, Lock, Star, BookOpen, CheckCircle2 } from "lucide-react";

interface RewardsViewProps {
  profile: UserProfile;
}

export const RewardsView: React.FC<RewardsViewProps> = ({ profile }) => {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Consistency", "Practice", "Career", "Life Skills", "Vocabulary"];

  const levelRoadmap = [
    { level: 1, title: "Curious Learner", xp: 0, icon: "🌱" },
    { level: 2, title: "Conversation Starter", xp: 250, icon: "🗣️" },
    { level: 3, title: "Everyday Speaker", xp: 500, icon: "🌿" },
    { level: 4, title: "Fluent Explorer", xp: 750, icon: "⭐" },
    { level: 5, title: "Interview Ready", xp: 1000, icon: "💼" },
    { level: 6, title: "Confident Communicator", xp: 1250, icon: "💬" },
    { level: 7, title: "English Champion", xp: 1500, icon: "🏆" },
  ];

  const filteredBadges = INITIAL_BADGES.filter((b) => {
    if (filter === "All") return true;
    return b.category === filter;
  });

  return (
    <div className="space-y-8 pb-20 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A7C59]/10 text-[#4A7C59] text-[10px] font-bold uppercase tracking-widest border border-[#4A7C59]/20 mb-2">
            <Star className="w-3.5 h-3.5 fill-[#4A7C59]" />
            <span>Gamified Learning Roadmap</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tighter text-[#1A1C1E]">
            Rewards & Achievement Gallery
          </h1>
          <p className="mt-1 text-[#1A1C1E]/70 text-sm font-serif italic">
            Earn XP, unlock milestone badges, and build your active English vocabulary.
          </p>
        </div>

        <div className="bg-[#1A1C1E] text-white p-5 rounded-2xl border border-[#1A1C1E]/10 text-center min-w-[180px] shadow-2xs">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Current Level</span>
          <div className="text-2xl font-bold tracking-tight text-white mt-0.5">Level {profile.level}</div>
          <div className="text-xs font-bold text-[#4A7C59] mt-0.5 uppercase tracking-wider">{profile.levelTitle}</div>
        </div>
      </div>

      {/* Level Progression Roadmap */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E] flex items-center gap-2">
          <Award className="w-4 h-4 text-[#4A7C59]" />
          Level Progression Roadmap
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-2">
          {levelRoadmap.map((item) => {
            const isCurrent = profile.level === item.level;
            const isUnlocked = profile.level >= item.level;

            return (
              <div
                key={item.level}
                className={`p-3.5 rounded-2xl border text-center transition-all ${
                  isCurrent
                    ? "bg-[#4A7C59]/10 border-[#4A7C59] text-[#1A1C1E]"
                    : isUnlocked
                    ? "bg-[#F9F8F6] border-[#1A1C1E]/10"
                    : "bg-[#F9F8F6]/50 border-[#1A1C1E]/5 opacity-50"
                }`}
              >
                <div className="text-2xl mb-1">{item.icon}</div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#1A1C1E]">Lvl {item.level}</div>
                <div className="text-[10px] font-medium text-[#1A1C1E]/70 truncate mt-0.5">{item.title}</div>
                <div className="text-[10px] font-mono text-[#1A1C1E]/40 mt-1">{item.xp} XP</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]">
            Achievement Badges ({INITIAL_BADGES.filter((b) => profile.unlockedBadges.includes(b.id)).length}/{INITIAL_BADGES.length})
          </h3>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  filter === cat
                    ? "bg-[#1A1C1E] text-white shadow-2xs"
                    : "bg-white text-[#1A1C1E]/60 border border-[#1A1C1E]/10 hover:bg-[#F9F8F6]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBadges.map((badge) => {
            const isUnlocked = profile.unlockedBadges.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`p-5 rounded-2xl border transition-all flex items-start gap-4 ${
                  isUnlocked
                    ? "bg-white border-[#1A1C1E]/10 shadow-2xs"
                    : "bg-[#F9F8F6]/70 border-[#1A1C1E]/5 opacity-60"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-2xs ${
                    isUnlocked ? "bg-[#4A7C59]/10 border border-[#4A7C59]/20" : "bg-[#1A1C1E]/10"
                  }`}
                >
                  {isUnlocked ? badge.icon : <Lock className="w-4 h-4 text-[#1A1C1E]/40" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#1A1C1E] truncate">{badge.title}</h4>
                    {isUnlocked && (
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#4A7C59] bg-[#4A7C59]/10 px-2 py-0.5 rounded-full border border-[#4A7C59]/20">
                        Unlocked
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#1A1C1E]/70 mt-1 leading-relaxed font-serif italic">{badge.description}</p>
                  <span className="inline-block mt-2 text-[9px] font-bold text-[#1A1C1E]/40 uppercase tracking-widest">
                    {badge.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Word Collector Dictionary */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#4A7C59]" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]">Word Collector Dictionary</h3>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A7C59] bg-[#4A7C59]/10 px-3 py-1 rounded-full border border-[#4A7C59]/20">
            {profile.wordsLearned.length} Words Mastered
          </span>
        </div>

        <p className="text-xs text-[#1A1C1E]/70 font-serif italic">
          Target vocabulary words successfully used in your AI speaking sessions:
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {profile.wordsLearned.map((word) => (
            <div
              key={word}
              className="bg-[#F9F8F6] border border-[#1A1C1E]/10 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-[#1A1C1E] flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4A7C59]" />
              <span>{word}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

