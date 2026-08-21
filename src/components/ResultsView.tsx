import React, { useEffect } from "react";
import { SessionEvaluation, Scenario } from "../types";
import confetti from "canvas-confetti";
import {
  Sparkles,
  Flame,
  Star,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  LayoutDashboard,
  TrendingUp,
  Award,
  BookOpen
} from "lucide-react";

interface ResultsViewProps {
  evaluation: SessionEvaluation;
  scenario: Scenario;
  onPracticeAgain: () => void;
  onTryAnother: () => void;
  onBackToDashboard: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  evaluation,
  scenario,
  onPracticeAgain,
  onTryAnother,
  onBackToDashboard,
}) => {
  useEffect(() => {
    // Launch celebratory confetti burst
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#4A7C59", "#1A1C1E", "#D4AF37"],
      });
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* Celebration Header */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4A7C59]/10 text-[#4A7C59] text-[10px] font-bold uppercase tracking-widest border border-[#4A7C59]/20">
          <Sparkles className="w-3.5 h-3.5 text-[#4A7C59]" />
          Session Completed • {scenario.title}
        </div>

        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tighter text-[#1A1C1E]">
          Great Speaking Performance 🎉
        </h1>

        <div className="flex items-center justify-center my-6">
          <div className="relative w-36 h-36 rounded-full bg-[#1A1C1E] text-white flex flex-col items-center justify-center shadow-md border-4 border-[#4A7C59]">
            <span className="text-4xl font-bold tracking-tight">{evaluation.overallScore}</span>
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">/ 100</span>
          </div>
        </div>

        <p className="text-[#1A1C1E]/80 text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-serif italic">
          "{evaluation.encouragement}"
        </p>

        {/* XP Earned Chips */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-6 border-t border-[#1A1C1E]/10">
          <div className="flex items-center gap-2 bg-[#4A7C59]/10 border border-[#4A7C59]/20 text-[#4A7C59] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-[#4A7C59]" />
            <span>+{evaluation.xpEarned} XP Earned</span>
          </div>
          <div className="flex items-center gap-2 bg-[#1A1C1E]/5 border border-[#1A1C1E]/10 text-[#1A1C1E] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 fill-[#1A1C1E]" />
            <span>Streak Maintained</span>
          </div>
          <div className="flex items-center gap-2 bg-[#4A7C59]/10 border border-[#4A7C59]/20 text-[#4A7C59] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-[#4A7C59]" />
            <span>Badge Progress Updated</span>
          </div>
        </div>
      </div>

      {/* Skills Assessment Grid */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs space-y-6">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E] flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#4A7C59]" />
          Speaking Skill Evaluation
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Fluency */}
          <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1A1C1E]">Fluency</span>
              <span className="text-xs font-bold text-[#1A1C1E]">{evaluation.fluency} / 100</span>
            </div>
            <div className="w-full bg-[#1A1C1E]/10 h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#4A7C59] h-full rounded-full" style={{ width: `${evaluation.fluency}%` }}></div>
            </div>
          </div>

          {/* Vocabulary */}
          <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1A1C1E]">Vocabulary</span>
              <span className="text-xs font-bold text-[#1A1C1E]">{evaluation.vocabulary} / 100</span>
            </div>
            <div className="w-full bg-[#1A1C1E]/10 h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#4A7C59] h-full rounded-full" style={{ width: `${evaluation.vocabulary}%` }}></div>
            </div>
          </div>

          {/* Grammar */}
          <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1A1C1E]">Grammar</span>
              <span className="text-xs font-bold text-[#1A1C1E]">{evaluation.grammar} / 100</span>
            </div>
            <div className="w-full bg-[#1A1C1E]/10 h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#4A7C59] h-full rounded-full" style={{ width: `${evaluation.grammar}%` }}></div>
            </div>
          </div>

          {/* Confidence */}
          <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1A1C1E]">Confidence</span>
              <span className="text-xs font-bold text-[#1A1C1E]">{evaluation.confidence} / 100</span>
            </div>
            <div className="w-full bg-[#1A1C1E]/10 h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#4A7C59] h-full rounded-full" style={{ width: `${evaluation.confidence}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Strengths & Actionable Improvements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-white p-6 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#4A7C59]" />
            Key Strengths
          </h3>
          <ul className="space-y-3">
            {evaluation.strengths.map((str, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs text-[#1A1C1E] font-serif italic bg-[#4A7C59]/5 p-3.5 rounded-2xl border border-[#4A7C59]/10">
                <span className="text-[#4A7C59] font-sans font-bold shrink-0">✓</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actionable Grammar Improvements */}
        <div className="bg-white p-6 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#1A1C1E]" />
            Target Improvements
          </h3>

          <div className="space-y-3">
            {evaluation.improvements.map((imp, i) => (
              <div key={i} className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/10 space-y-1 text-xs">
                <div className="flex items-center gap-1.5 text-red-600 font-medium">
                  <span className="line-through font-mono">{imp.original}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#4A7C59] font-bold">
                  <span className="font-mono">➜ {imp.improved}</span>
                </div>
                <p className="text-[#1A1C1E]/60 text-[11px] pt-1 font-serif italic">{imp.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Next Lesson Box */}
      <div className="bg-[#1A1C1E] text-white p-7 sm:p-8 rounded-3xl shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A7C59]">
            Recommended Next Lesson
          </span>
          <h4 className="text-lg font-bold text-white mt-1">
            {evaluation.recommendedNextLesson}
          </h4>
        </div>
        <button
          onClick={onTryAnother}
          className="bg-[#4A7C59] hover:bg-[#3d674a] text-white font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 shadow-2xs"
        >
          <span>Continue Journey</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Action Buttons Footer */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
        <button
          onClick={onPracticeAgain}
          className="bg-white hover:bg-[#F9F8F6] text-[#1A1C1E] font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider border border-[#1A1C1E]/20 transition-all flex items-center gap-2 shadow-2xs"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Practice Again</span>
        </button>

        <button
          onClick={onTryAnother}
          className="bg-[#1A1C1E] hover:bg-[#2d3034] text-white font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-2xs"
        >
          <span>Try Another Scenario</span>
          <ArrowRight className="w-4 h-4 text-[#4A7C59]" />
        </button>

        <button
          onClick={onBackToDashboard}
          className="bg-white hover:bg-[#F9F8F6] text-[#1A1C1E]/70 font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all flex items-center gap-2 border border-[#1A1C1E]/10"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>
      </div>
    </div>
  );
};

