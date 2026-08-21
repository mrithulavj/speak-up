import React, { useState } from "react";
import { UserProfile, WordGardenItem } from "../types";
import { Sprout, BookOpen, Sparkles, CheckCircle2, Volume2, Award, Calendar } from "lucide-react";

interface WordGardenViewProps {
  profile: UserProfile;
}

export const WordGardenView: React.FC<WordGardenViewProps> = ({ profile }) => {
  const [selectedWord, setSelectedWord] = useState<WordGardenItem | null>(null);

  const garden = profile.wordGarden || [];

  const masteredCount = garden.filter((w) => w.masteryStatus === "Mastered").length;
  const growingCount = garden.filter((w) => w.masteryStatus === "Growing").length;
  const practicingCount = garden.filter((w) => w.masteryStatus === "Practicing" || w.masteryStatus === "New").length;

  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Garden Editorial Hero Banner */}
      <div className="bg-[#4A7C59]/10 border border-[#4A7C59]/20 p-6 sm:p-8 rounded-3xl space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-[#4A7C59] text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
            My Word Garden 🌱
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#4A7C59]">
            Vocabulary Collection & Growth Tracker
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1C1E] tracking-tight">
          Watch Your Vocabulary Grow
        </h2>
        <p className="text-sm sm:text-base text-[#1A1C1E]/80 font-serif italic leading-relaxed">
          Every word you practice and speak correctly is planted here. As you reuse words in Table Topics and daily sessions, they flourish into Mastered plants.
        </p>
      </div>

      {/* Garden Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-[#1A1C1E]/10 p-5 rounded-2xl text-center space-y-1 shadow-2xs">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1C1E]/50 block">
            Total Planted
          </span>
          <span className="text-3xl font-extrabold text-[#1A1C1E]">
            {garden.length} <span className="text-sm font-normal">Words</span>
          </span>
        </div>

        <div className="bg-white border border-[#1A1C1E]/10 p-5 rounded-2xl text-center space-y-1 shadow-2xs">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A7C59] block">
            Mastered 🌳
          </span>
          <span className="text-3xl font-extrabold text-[#4A7C59]">
            {masteredCount}
          </span>
        </div>

        <div className="bg-white border border-[#1A1C1E]/10 p-5 rounded-2xl text-center space-y-1 shadow-2xs">
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 block">
            Growing 🌿
          </span>
          <span className="text-3xl font-extrabold text-emerald-700">
            {growingCount}
          </span>
        </div>

        <div className="bg-white border border-[#1A1C1E]/10 p-5 rounded-2xl text-center space-y-1 shadow-2xs">
          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 block">
            Practicing 🌱
          </span>
          <span className="text-3xl font-extrabold text-amber-700">
            {practicingCount}
          </span>
        </div>
      </div>

      {/* Garden Cards Grid */}
      <div className="bg-white border border-[#1A1C1E]/10 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xs">
        <div className="flex items-center justify-between border-b border-[#1A1C1E]/10 pb-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E] flex items-center gap-2">
            <Sprout className="w-4 h-4 text-[#4A7C59]" />
            Your Living Vocabulary Garden
          </h3>
          <span className="text-xs font-bold uppercase tracking-wider text-[#4A7C59]">
            🔥 {profile.vocabularyStreak || 12} Day Vocabulary Streak
          </span>
        </div>

        {garden.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <Sprout className="w-12 h-12 text-[#4A7C59]/40 mx-auto" />
            <h4 className="text-lg font-bold text-[#1A1C1E]">Your garden is waiting!</h4>
            <p className="text-xs text-[#1A1C1E]/60 font-serif italic max-w-sm mx-auto">
              Complete your first "Word of the Day" challenge to plant your first vocabulary seed.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {garden.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedWord(item)}
                className="border border-[#1A1C1E]/10 p-5 rounded-2xl bg-white hover:border-[#4A7C59] transition-all cursor-pointer shadow-2xs group hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                        item.masteryStatus === "Mastered"
                          ? "bg-[#4A7C59] text-white"
                          : item.masteryStatus === "Growing"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.masteryStatus === "Mastered"
                        ? "🌳 Mastered"
                        : item.masteryStatus === "Growing"
                        ? "🌿 Growing"
                        : "🌱 Practicing"}
                    </span>
                    <span className="text-[10px] text-[#1A1C1E]/40 font-mono">
                      Used {item.successfulUses}x
                    </span>
                  </div>

                  <h4 className="text-xl font-serif italic text-[#1A1C1E] group-hover:text-[#4A7C59] transition-colors">
                    {item.word}
                  </h4>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1C1E]/50 block mb-2">
                    {item.wordType}
                  </span>

                  <p className="text-xs text-[#1A1C1E]/70 line-clamp-2 leading-relaxed">
                    {item.definition}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1A1C1E]/5 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[#4A7C59]">
                  <span>View Details</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}

            {/* Next Unlock Locked Card Placeholder */}
            <div className="border border-dashed border-[#1A1C1E]/20 p-5 rounded-2xl bg-[#F9F8F6]/50 flex flex-col items-center justify-center text-center space-y-2 text-[#1A1C1E]/40 min-h-[160px]">
              <Sprout className="w-6 h-6 opacity-40 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider">
                🔒 New Word Unlocks Tomorrow
              </span>
              <span className="text-[10px] font-serif italic">
                Come back daily to keep growing your garden
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Word Detail Modal */}
      {selectedWord && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#1A1C1E]/10 p-6 sm:p-8 rounded-3xl max-w-lg w-full space-y-6 shadow-2xl relative animate-fade-in">
            <button
              onClick={() => setSelectedWord(null)}
              className="absolute top-6 right-6 text-xl text-[#1A1C1E]/40 hover:text-[#1A1C1E] font-bold"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span
                className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-2 ${
                  selectedWord.masteryStatus === "Mastered"
                    ? "bg-[#4A7C59] text-white"
                    : selectedWord.masteryStatus === "Growing"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {selectedWord.masteryStatus}
              </span>
              <div className="flex items-baseline gap-3">
                <h3 className="text-4xl font-serif italic text-[#1A1C1E]">
                  {selectedWord.word}
                </h3>
                <button
                  onClick={() => speakText(selectedWord.word)}
                  className="text-[#4A7C59] hover:text-[#3d674a] transition-colors p-1"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#4A7C59] block">
                {selectedWord.wordType}
              </span>
            </div>

            <div className="space-y-3 bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5 text-xs">
              <div>
                <span className="font-bold uppercase text-[10px] text-[#1A1C1E]/50 block mb-0.5">
                  Definition
                </span>
                <p className="text-[#1A1C1E] font-medium leading-relaxed">
                  {selectedWord.definition}
                </p>
              </div>

              <div>
                <span className="font-bold uppercase text-[10px] text-[#1A1C1E]/50 block mb-0.5">
                  Example Sentence
                </span>
                <p className="text-[#1A1C1E] font-serif italic leading-relaxed">
                  "{selectedWord.exampleSentence}"
                </p>
              </div>

              {selectedWord.usageTip && (
                <div>
                  <span className="font-bold uppercase text-[10px] text-[#4A7C59] block mb-0.5">
                    Usage Tip
                  </span>
                  <p className="text-[#1A1C1E]/80 leading-relaxed">
                    {selectedWord.usageTip}
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center text-xs border-t border-[#1A1C1E]/10 pt-4">
              <span className="text-[#1A1C1E]/50 flex items-center gap-1 font-mono text-[11px]">
                <Calendar className="w-3.5 h-3.5" /> Learned {selectedWord.dateLearned}
              </span>
              <span className="font-bold text-[#4A7C59]">
                Spoken Correctly {selectedWord.successfulUses} Times
              </span>
            </div>

            <button
              onClick={() => setSelectedWord(null)}
              className="w-full bg-[#1A1C1E] text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
