import React from "react";
import { UserProfile, PracticeSessionLog } from "../types";
import { getStoredSessions } from "../services/storageService";
import {
  User,
  TrendingUp,
  Sparkles,
  Calendar,
  Clock,
  Star,
  CheckCircle2,
  BookMarked
} from "lucide-react";

interface ProfileViewProps {
  profile: UserProfile;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ profile }) => {
  const sessions = getStoredSessions();

  return (
    <div className="space-y-8 pb-20 max-w-5xl mx-auto">
      {/* Student Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#1A1C1E] text-white flex items-center justify-center font-bold text-2xl shadow-sm border border-[#1A1C1E]/10">
            🌱
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tighter text-[#1A1C1E]">
                {profile.name}
              </h1>
              <span className="bg-[#4A7C59]/10 text-[#4A7C59] text-[10px] font-bold uppercase tracking-widest px-3 py-0.5 rounded-full border border-[#4A7C59]/20">
                {profile.englishLevel}
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]/50 mt-1">
              Level {profile.level} • {profile.levelTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#1A1C1E] text-white p-4 rounded-2xl border border-[#1A1C1E]/10 text-center min-w-[120px] shadow-2xs">
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Sessions</span>
            <div className="text-xl font-bold tracking-tight text-white mt-0.5">{profile.completedSessionsCount}</div>
          </div>
          <div className="bg-[#1A1C1E] text-white p-4 rounded-2xl border border-[#1A1C1E]/10 text-center min-w-[120px] shadow-2xs">
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Total XP</span>
            <div className="text-xl font-bold tracking-tight text-white mt-0.5">{profile.totalXP.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* AI Confidence Tracker Chart */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#4A7C59]" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]">Speaking Confidence Tracker</h3>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A7C59] bg-[#4A7C59]/10 px-3 py-1 rounded-full border border-[#4A7C59]/20">
            +33% Improvement
          </span>
        </div>

        {/* Visual Bar Chart */}
        <div className="grid grid-cols-4 gap-4 pt-4 pb-2">
          {profile.confidenceHistory.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <span className="text-xs font-bold text-[#1A1C1E]">{item.score}%</span>
              <div className="w-full bg-[#1A1C1E]/5 h-28 rounded-2xl p-1 flex items-end border border-[#1A1C1E]/10">
                <div
                  className="w-full bg-[#4A7C59] rounded-xl transition-all duration-700"
                  style={{ height: `${item.score}%` }}
                ></div>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1C1E]/50">{item.week}</span>
            </div>
          ))}
        </div>

        <div className="bg-[#4A7C59]/10 p-4 rounded-2xl border border-[#4A7C59]/20 text-xs text-[#1A1C1E] flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#4A7C59] shrink-0 mt-0.5" />
          <p className="leading-relaxed font-serif italic">
            <strong className="text-[#1A1C1E] font-sans font-bold not-italic">Gemini AI Observation:</strong> You are answering more completely and using fewer pauses than before. Your average speech length has expanded by 40% in recent sessions.
          </p>
        </div>
      </div>

      {/* Personalized Learning Plan */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <BookMarked className="w-4 h-4 text-[#4A7C59]" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]">Your Focus Areas This Week</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/10 text-xs space-y-1">
            <div className="flex items-center gap-1.5 text-[#4A7C59] font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#4A7C59]" />
              <span className="uppercase tracking-wider">Sentence Expansion</span>
            </div>
            <p className="text-[#1A1C1E]/70 text-[11px] pt-1 font-serif italic">
              Speak in longer, compound sentences using conjunctions ("because", "although").
            </p>
          </div>

          <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/10 text-xs space-y-1">
            <div className="flex items-center gap-1.5 text-[#4A7C59] font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#4A7C59]" />
              <span className="uppercase tracking-wider">Past Tense Precision</span>
            </div>
            <p className="text-[#1A1C1E]/70 text-[11px] pt-1 font-serif italic">
              Consistently use simple past and present perfect when describing yesterday's events.
            </p>
          </div>

          <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/10 text-xs space-y-1">
            <div className="flex items-center gap-1.5 text-[#4A7C59] font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#4A7C59]" />
              <span className="uppercase tracking-wider">Transition Phrases</span>
            </div>
            <p className="text-[#1A1C1E]/70 text-[11px] pt-1 font-serif italic">
              Incorporate connectors like "however", "therefore", and "in addition" during interview scenarios.
            </p>
          </div>
        </div>
      </div>

      {/* Practice History Session Logs */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E] flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#4A7C59]" />
          Practice History Logs
        </h3>

        <div className="space-y-3">
          {sessions.map((sess) => (
            <div
              key={sess.id}
              className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#1A1C1E] text-sm">{sess.scenarioTitle}</span>
                  <span className="bg-[#1A1C1E]/10 text-[#1A1C1E] px-2.5 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider">
                    {sess.path}
                  </span>
                </div>
                <div className="text-[#1A1C1E]/50 mt-1 flex items-center gap-3 font-serif italic text-[11px]">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-[#4A7C59]" /> {sess.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-[#4A7C59]" /> {sess.durationMinutes} min</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm font-bold text-[#1A1C1E]">{sess.score}/100</div>
                  <div className="text-[10px] text-[#4A7C59] font-bold flex items-center gap-1 uppercase tracking-wider">
                    <Star className="w-3 h-3 fill-[#4A7C59] text-[#4A7C59]" /> +{sess.xp} XP
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

