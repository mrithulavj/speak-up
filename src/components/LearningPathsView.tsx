import React, { useState } from "react";
import { LearningPath, EnglishLevel } from "../types";
import { MessageCircle, Briefcase, Globe, Sparkles, Send, Play } from "lucide-react";

interface LearningPathsViewProps {
  onStartScenario: (path: LearningPath, topic?: string, level?: EnglishLevel, customInput?: string) => void;
}

export const LearningPathsView: React.FC<LearningPathsViewProps> = ({ onStartScenario }) => {
  const [activeTab, setActiveTab] = useState<LearningPath>("conversations");
  const [selectedLevel, setSelectedLevel] = useState<EnglishLevel>("Intermediate");
  const [customInput, setCustomInput] = useState("");

  const conversationTopics = [
    { title: "Ordering Coffee at Green Café", desc: "Practice polite orders, customized milk, and pastries.", time: "4 min" },
    { title: "Meeting a New Classmate", desc: "Introduce yourself, talk about hobbies and campus life.", time: "5 min" },
    { title: "Asking for City Directions", desc: "Ask where the nearest metro or museum is located.", time: "4 min" },
    { title: "Talking About Weekend Plans", desc: "Discuss movies, hiking trips, or relaxing activities.", time: "5 min" },
    { title: "Calling Customer Support", desc: "Explain an issue with a delivery order calmly.", time: "5 min" },
    { title: "Discussing a Favorite Movie", desc: "Express opinions, favorite characters, and plot summaries.", time: "6 min" },
  ];

  const interviewTopics = [
    { title: "Software Developer Technical Intro", desc: "Introduce your technical skills, projects, and stack.", time: "6 min" },
    { title: "HR Behavioral Screening", desc: "Answer questions about teamwork, challenges, and growth.", time: "5 min" },
    { title: "Tech Internship Interview", desc: "Discuss coursework, problem solving, and motivation.", time: "5 min" },
    { title: "College Placement Interview", desc: "Highlight academic achievements and leadership.", time: "6 min" },
    { title: "Leadership & Team Management", desc: "Explain how you manage deadlines and resolve conflict.", time: "6 min" },
  ];

  const situationTopics = [
    { title: "Airport Immigration Control", desc: "Answer passport control questions regarding travel purpose.", time: "5 min" },
    { title: "Hotel Check-In & Room Preference", desc: "Confirm reservation, ask about breakfast & late checkout.", time: "5 min" },
    { title: "Doctor Appointment & Symptoms", desc: "Describe how you feel and understand prescription advice.", time: "6 min" },
    { title: "Team Meeting & Deadline Discussion", desc: "Provide status updates and negotiate project milestones.", time: "6 min" },
    { title: "Asking for Help in a Department Store", desc: "Find clothing sizes, return items, or ask for discounts.", time: "4 min" },
    { title: "Giving a Short Project Presentation", desc: "Deliver a 3-minute project overview and handle Q&A.", time: "6 min" },
  ];

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    onStartScenario(activeTab, undefined, selectedLevel, customInput.trim());
  };

  return (
    <div className="space-y-8 pb-20 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A7C59]">Practice Catalogue</span>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tighter text-[#1A1C1E] mt-1">
          Choose Your Practice Path
        </h1>
        <p className="mt-1 text-[#1A1C1E]/70 text-sm font-serif italic">
          Select a domain or type a custom role. Gemini will generate a unique AI persona for you.
        </p>

        {/* English Level Selector */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-[#1A1C1E]/10">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1C1E]/50">Target Level:</span>
          {(["Beginner", "Intermediate", "Advanced"] as EnglishLevel[]).map((level) => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                selectedLevel === level
                  ? "bg-[#1A1C1E] text-white shadow-2xs"
                  : "bg-[#1A1C1E]/5 text-[#1A1C1E] hover:bg-[#1A1C1E]/10"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Path Category Tabs */}
      <div className="flex bg-white p-1 rounded-full border border-[#1A1C1E]/10 max-w-xl mx-auto shadow-2xs">
        <button
          onClick={() => setActiveTab("conversations")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === "conversations"
              ? "bg-[#4A7C59] text-white shadow-xs"
              : "text-[#1A1C1E]/60 hover:text-[#1A1C1E]"
          }`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Conversations</span>
        </button>

        <button
          onClick={() => setActiveTab("interviews")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === "interviews"
              ? "bg-[#4A7C59] text-white shadow-xs"
              : "text-[#1A1C1E]/60 hover:text-[#1A1C1E]"
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Interviews</span>
        </button>

        <button
          onClick={() => setActiveTab("situations")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
            activeTab === "situations"
              ? "bg-[#4A7C59] text-white shadow-xs"
              : "text-[#1A1C1E]/60 hover:text-[#1A1C1E]"
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Real-Life</span>
        </button>
      </div>

      {/* Custom Topic Generator Input Box */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#1A1C1E]/10 shadow-2xs">
        <div className="flex items-center gap-2 text-[10px] font-bold text-[#4A7C59] uppercase tracking-widest mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          Custom AI Persona Generator
        </div>
        <p className="text-[#1A1C1E]/70 text-xs mb-4 font-serif italic">
          Describe any specific role, interview position, or situation you wish to practice:
        </p>

        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder={
              activeTab === "interviews"
                ? 'e.g. "I am applying for a Software Engineering Internship at Google"'
                : 'e.g. "Negotiating rent discount with an apartment landlord"'
            }
            className="flex-1 bg-[#F9F8F6] border border-[#1A1C1E]/10 rounded-2xl px-4 py-3 text-sm text-[#1A1C1E] focus:outline-none focus:border-[#4A7C59]"
          />
          <button
            type="submit"
            disabled={!customInput.trim()}
            className="bg-[#1A1C1E] hover:bg-[#2d3034] disabled:opacity-40 text-white px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 shadow-2xs"
          >
            <span>Generate</span>
            <Send className="w-3.5 h-3.5 text-[#4A7C59]" />
          </button>
        </form>
      </div>

      {/* Topic Catalog Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]">
          Popular Scenarios for {activeTab === "conversations" ? "Daily Conversations" : activeTab === "interviews" ? "Interview Practice" : "Real-Life Situations"}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(activeTab === "conversations"
            ? conversationTopics
            : activeTab === "interviews"
            ? interviewTopics
            : situationTopics
          ).map((topic, idx) => (
            <div
              key={idx}
              onClick={() => onStartScenario(activeTab, topic.title, selectedLevel)}
              className="group bg-white p-6 rounded-2xl border border-[#1A1C1E]/10 hover:border-[#4A7C59] transition-all cursor-pointer shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#1A1C1E]/50 mb-2">
                  <span className="bg-[#1A1C1E]/5 text-[#1A1C1E] px-2 py-0.5 rounded">{selectedLevel}</span>
                  <span>{topic.time}</span>
                </div>
                <h4 className="text-base font-bold text-[#1A1C1E] group-hover:text-[#4A7C59] transition-colors leading-snug">
                  {topic.title}
                </h4>
                <p className="mt-2 text-[#1A1C1E]/70 text-xs leading-relaxed font-serif italic">
                  {topic.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#1A1C1E]/5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4A7C59] flex items-center gap-1.5">
                  <Play className="w-3 h-3 fill-[#4A7C59]" /> Start Practice
                </span>
                <span className="text-[10px] text-[#1A1C1E]/40 font-mono">+75 XP</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

