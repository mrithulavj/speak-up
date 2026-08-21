import React from "react";
import { LayoutDashboard, Mic, MessageSquare, Award, User } from "lucide-react";

interface BottomNavProps {
  activeTab: "dashboard" | "confidence" | "speak" | "rewards" | "profile";
  setActiveTab: (tab: "dashboard" | "confidence" | "speak" | "rewards" | "profile") => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-3 py-1.5 flex justify-around items-center">
      <button
        onClick={() => setActiveTab("dashboard")}
        className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
          activeTab === "dashboard" ? "text-emerald-800 bg-emerald-50" : "text-stone-500"
        }`}
      >
        <LayoutDashboard className="w-4 h-4" />
        <span>Dashboard</span>
      </button>

      <button
        onClick={() => setActiveTab("confidence")}
        className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
          activeTab === "confidence" ? "text-emerald-800 bg-emerald-50" : "text-stone-500"
        }`}
      >
        <Mic className="w-4 h-4" />
        <span>Confidence</span>
      </button>

      <button
        onClick={() => setActiveTab("speak")}
        className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
          activeTab === "speak" ? "text-emerald-800 bg-emerald-50" : "text-stone-500"
        }`}
      >
        <MessageSquare className="w-4 h-4" />
        <span>Paths</span>
      </button>

      <button
        onClick={() => setActiveTab("rewards")}
        className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
          activeTab === "rewards" ? "text-emerald-800 bg-emerald-50" : "text-stone-500"
        }`}
      >
        <Award className="w-4 h-4" />
        <span>Garden</span>
      </button>

      <button
        onClick={() => setActiveTab("profile")}
        className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
          activeTab === "profile" ? "text-emerald-800 bg-emerald-50" : "text-stone-500"
        }`}
      >
        <User className="w-4 h-4" />
        <span>Profile</span>
      </button>
    </nav>
  );
};
