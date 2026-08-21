import React, { useState, useEffect, useRef } from "react";
import { UserProfile, TableTopicPrompt, TableTopicEvaluation } from "../types";
import { generateTableTopic, evaluateTableTopic } from "../services/geminiService";
import { recordTableTopicCompletion } from "../services/storageService";
import {
  Mic,
  MicOff,
  Square,
  Play,
  RotateCcw,
  Sparkles,
  Award,
  CheckCircle2,
  Clock,
  Volume2,
  HelpCircle,
  BarChart3,
  Flame,
  ArrowRight
} from "lucide-react";

interface TableTopicsViewProps {
  profile: UserProfile;
  onProfileUpdate: (updatedProfile: UserProfile) => void;
  defaultPromptText?: string;
}

export const TableTopicsView: React.FC<TableTopicsViewProps> = ({
  profile,
  onProfileUpdate,
  defaultPromptText,
}) => {
  const [promptData, setPromptData] = useState<TableTopicPrompt | null>(null);
  const [loadingPrompt, setLoadingPrompt] = useState(false);
  
  // Timed challenge state
  const [selectedTime, setSelectedTime] = useState<number>(60); // 60s default
  const [prepSeconds, setPrepSeconds] = useState<number | null>(null); // Prep countdown
  const [isPrepping, setIsPrepping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(60);
  const [secondsSpoken, setSecondsSpoken] = useState<number>(0);

  // Speech Recognition state
  const [transcript, setTranscript] = useState<string>("");
  const recognitionRef = useRef<any>(null);

  // Evaluation State
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<TableTopicEvaluation | null>(null);

  useEffect(() => {
    loadNewTopic();
  }, [profile.englishLevel]);

  const loadNewTopic = async () => {
    setLoadingPrompt(true);
    setEvaluation(null);
    setTranscript("");
    setIsSpeaking(false);
    setIsPrepping(false);
    try {
      const topic = await generateTableTopic(
        profile.englishLevel,
        profile.completedTableTopics || []
      );
      if (defaultPromptText && defaultPromptText !== topic.prompt) {
        topic.prompt = defaultPromptText;
      }
      setPromptData(topic);
    } catch (err) {
      console.error("Failed to load topic:", err);
      setPromptData({
        id: "tt-default",
        prompt: defaultPromptText || "If you could change one thing about education, what would it be?",
        topic: "Education & Learning",
        suggestedPoints: [
          "Focus on practical life skills",
          "Personalized pace using AI",
          "Real-world problem solving over memorization"
        ],
        difficulty: profile.englishLevel,
        timeOptions: [30, 60, 90, 120]
      });
    } finally {
      setLoadingPrompt(false);
    }
  };

  // Setup Web Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: any) => {
        let currentTranscript = "";
        for (let i = 0; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript + " ";
        }
        setTranscript(currentTranscript.trim());
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  // Timer intervals
  useEffect(() => {
    let interval: any = null;

    if (isPrepping && prepSeconds !== null) {
      interval = setInterval(() => {
        setPrepSeconds((prev) => {
          if (prev === null || prev <= 1) {
            clearInterval(interval);
            setIsPrepping(false);
            startSpeakingNow();
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (isSpeaking && !isPaused) {
      interval = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            finishSpeaking();
            return 0;
          }
          return prev - 1;
        });
        setSecondsSpoken((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPrepping, isSpeaking, isPaused]);

  const handleStartWithPrep = () => {
    setTranscript("");
    setEvaluation(null);
    setPrepSeconds(5);
    setIsPrepping(true);
  };

  const startSpeakingNow = () => {
    setSecondsRemaining(selectedTime);
    setSecondsSpoken(0);
    setIsSpeaking(true);
    setIsPaused(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.warn("Recognition already active or failed:", e);
      }
    }
  };

  const togglePause = () => {
    if (isPaused) {
      setIsPaused(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {}
      }
    } else {
      setIsPaused(true);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
    }
  };

  const finishSpeaking = async () => {
    setIsSpeaking(false);
    setIsPaused(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }

    setIsEvaluating(true);
    try {
      const speechText = transcript || "I believe education should focus on real world skills like communication and problem solving.";
      const duration = secondsSpoken || selectedTime;
      const evalResult = await evaluateTableTopic(
        promptData?.prompt || "",
        speechText,
        duration,
        selectedTime,
        profile.englishLevel
      );

      setEvaluation(evalResult);

      // Save to profile and add XP
      const updatedProfile = recordTableTopicCompletion(
        promptData?.prompt || "",
        evalResult.xpEarned || 75
      );
      onProfileUpdate(updatedProfile);
    } catch (err) {
      console.error("Evaluation failed:", err);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Editorial Title Box */}
      <div className="bg-[#4A7C59]/10 border border-[#4A7C59]/20 p-6 sm:p-8 rounded-3xl space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-[#4A7C59] text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
            Toastmasters Inspired 🎲
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#4A7C59]">
            Level: {profile.englishLevel}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1C1E] tracking-tight">
          Table Topics Impromptu Challenge
        </h2>
        <p className="text-sm sm:text-base text-[#1A1C1E]/80 font-serif italic leading-relaxed">
          Think on your feet! Speak spontaneously without a script. Gemini generates dynamic prompts tailored to your level and evaluates your confidence, fluency, and filler words.
        </p>
      </div>

      {!evaluation && (
        <div className="bg-white border border-[#1A1C1E]/10 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xs">
          {/* Prompt Header */}
          <div className="flex items-center justify-between border-b border-[#1A1C1E]/10 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#4A7C59]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]/60">
                Today's Prompt • {promptData?.topic || "Loading Topic..."}
              </span>
            </div>
            <button
              onClick={loadNewTopic}
              disabled={loadingPrompt || isSpeaking || isPrepping}
              className="text-xs font-bold uppercase tracking-wider text-[#4A7C59] hover:underline flex items-center gap-1 disabled:opacity-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>New Topic</span>
            </button>
          </div>

          {/* Main Prompt Statement */}
          <div className="py-4">
            {loadingPrompt ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-8 bg-[#1A1C1E]/10 rounded-xl w-3/4"></div>
                <div className="h-4 bg-[#1A1C1E]/10 rounded-xl w-1/2"></div>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-serif italic text-[#1A1C1E] leading-snug">
                  "{promptData?.prompt}"
                </h3>

                {promptData?.suggestedPoints && promptData.suggestedPoints.length > 0 && (
                  <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#1A1C1E]/60 mb-2">
                      💡 Quick Angles To Consider:
                    </span>
                    <ul className="flex flex-wrap gap-2">
                      {promptData.suggestedPoints.map((point, idx) => (
                        <li
                          key={idx}
                          className="text-xs bg-white border border-[#1A1C1E]/10 px-3 py-1 rounded-full text-[#1A1C1E]/80"
                        >
                          • {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Time Selector */}
          {!isSpeaking && !isPrepping && (
            <div className="space-y-3 pt-2">
              <span className="block text-xs font-bold uppercase tracking-widest text-[#1A1C1E]">
                Select Speaking Duration:
              </span>
              <div className="flex flex-wrap gap-3">
                {[30, 60, 90, 120].map((seconds) => (
                  <button
                    key={seconds}
                    onClick={() => setSelectedTime(seconds)}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      selectedTime === seconds
                        ? "bg-[#4A7C59] text-white shadow-sm"
                        : "bg-[#F9F8F6] text-[#1A1C1E] border border-[#1A1C1E]/10 hover:border-[#4A7C59]"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 inline mr-1.5" />
                    {seconds === 120 ? "2 Minutes" : `${seconds} Seconds`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Prep Countdown Overlay */}
          {isPrepping && (
            <div className="bg-[#1A1C1E] text-white p-8 rounded-3xl text-center space-y-3 animate-fade-in">
              <span className="text-xs font-bold uppercase tracking-widest opacity-60">
                Preparation Time
              </span>
              <div className="text-6xl font-extrabold text-[#4A7C59] animate-bounce">
                {prepSeconds}
              </div>
              <p className="text-xs text-white/70 italic font-serif">
                Take a deep breath and organize your opening thoughts...
              </p>
            </div>
          )}

          {/* Timed Challenge Active Interface */}
          {isSpeaking && (
            <div className="space-y-6 pt-2">
              <div className="bg-[#1A1C1E] text-white p-6 sm:p-8 rounded-3xl space-y-6 relative overflow-hidden">
                <div className="flex justify-between items-center relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full bg-red-500 animate-ping"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-red-400">
                      LIVE RECORDING
                    </span>
                  </div>
                  <div className="text-2xl font-mono font-bold text-white">
                    {Math.floor(secondsRemaining / 60)}:
                    {(secondsRemaining % 60).toString().padStart(2, "0")}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#4A7C59] h-full transition-all duration-1000"
                    style={{
                      width: `${((selectedTime - secondsRemaining) / selectedTime) * 100}%`,
                    }}
                  ></div>
                </div>

                {/* Mic Pulsing Graphic */}
                <div className="flex justify-center my-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-[#4A7C59]/20 animate-ping absolute inset-0"></div>
                    <div className="w-20 h-20 rounded-full bg-[#4A7C59] flex items-center justify-center text-white relative z-10 shadow-lg">
                      <Mic className="w-8 h-8 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Live Transcript Display */}
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-xs space-y-2">
                  <span className="block text-[10px] uppercase font-bold text-white/50 tracking-widest">
                    Live Speech Transcript:
                  </span>
                  <p className="text-white/90 min-h-[40px] italic font-serif leading-relaxed">
                    {transcript || "Speak clearly into your microphone..."}
                  </p>
                </div>

                {/* Speech Textarea Fallback for Editing */}
                <div className="space-y-1">
                  <span className="text-[10px] text-white/50 uppercase tracking-wider block">
                    You can also tweak or type your response here:
                  </span>
                  <textarea
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    placeholder="Type or edit your spoken response..."
                    className="w-full bg-white/10 border border-white/20 text-white rounded-xl p-3 text-xs focus:outline-none focus:border-[#4A7C59]"
                    rows={2}
                  />
                </div>

                {/* Controls */}
                <div className="flex justify-center gap-4 pt-2 relative z-10">
                  <button
                    onClick={togglePause}
                    className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
                  >
                    {isPaused ? <Play className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                    <span>{isPaused ? "Resume" : "Pause"}</span>
                  </button>

                  <button
                    onClick={finishSpeaking}
                    className="bg-[#4A7C59] hover:bg-[#3d674a] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Finish Challenge</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Action Start Buttons */}
          {!isSpeaking && !isPrepping && (
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-[#1A1C1E]/10">
              <button
                onClick={handleStartWithPrep}
                className="flex-1 bg-[#1A1C1E] hover:bg-[#2d3034] text-white py-4 rounded-full font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-3 transition-colors shadow-md cursor-pointer"
              >
                <Clock className="w-4 h-4 text-[#4A7C59]" />
                <span>5s Prep Then Speak 🎤</span>
              </button>

              <button
                onClick={startSpeakingNow}
                className="flex-1 border-2 border-[#1A1C1E] hover:bg-[#1A1C1E]/5 text-[#1A1C1E] py-4 rounded-full font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-3 transition-colors cursor-pointer"
              >
                <Mic className="w-4 h-4 text-[#4A7C59]" />
                <span>Start Speaking Immediately</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Evaluating State Loader */}
      {isEvaluating && (
        <div className="bg-white border border-[#1A1C1E]/10 p-12 rounded-3xl text-center space-y-4 shadow-2xs">
          <div className="w-12 h-12 border-4 border-[#4A7C59] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <h3 className="text-xl font-bold text-[#1A1C1E]">Gemini Toastmasters Evaluator at Work...</h3>
          <p className="text-xs text-[#1A1C1E]/60 font-serif italic">
            Analyzing your fluency, filler words ("um", "uh", "like"), vocabulary richness, and sentence structure...
          </p>
        </div>
      )}

      {/* Evaluation Results View */}
      {evaluation && !isEvaluating && (
        <div className="bg-white border border-[#1A1C1E]/10 p-6 sm:p-10 rounded-3xl space-y-8 shadow-md">
          {/* Top Banner Celebration */}
          <div className="bg-[#4A7C59]/10 border border-[#4A7C59]/20 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#4A7C59] flex items-center gap-1.5 justify-center sm:justify-start">
                <Award className="w-4 h-4" /> Table Topic Completed!
              </span>
              <h3 className="text-2xl font-bold text-[#1A1C1E]">
                {evaluation.encouragement}
              </h3>
            </div>
            <div className="bg-[#4A7C59] text-white px-5 py-3 rounded-2xl text-center shrink-0 shadow-sm">
              <span className="block text-2xl font-extrabold">+{evaluation.xpEarned} XP</span>
              <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">
                🔥 Streak Maintained
              </span>
            </div>
          </div>

          {/* Scores Overview Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5 text-center">
              <span className="block text-[10px] uppercase font-bold text-[#1A1C1E]/50 tracking-widest mb-1">
                Overall Score
              </span>
              <span className="text-3xl font-extrabold text-[#1A1C1E]">{evaluation.overallScore}/100</span>
            </div>

            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5 text-center">
              <span className="block text-[10px] uppercase font-bold text-[#1A1C1E]/50 tracking-widest mb-1">
                Fluency
              </span>
              <span className="text-3xl font-extrabold text-[#4A7C59]">{evaluation.fluency}%</span>
            </div>

            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5 text-center">
              <span className="block text-[10px] uppercase font-bold text-[#1A1C1E]/50 tracking-widest mb-1">
                Confidence
              </span>
              <span className="text-3xl font-extrabold text-[#1A1C1E]">{evaluation.confidence}%</span>
            </div>

            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5 text-center">
              <span className="block text-[10px] uppercase font-bold text-[#1A1C1E]/50 tracking-widest mb-1">
                Filler Words
              </span>
              <span className="text-3xl font-extrabold text-amber-600">
                {evaluation.fillerWordsCount}
              </span>
            </div>
          </div>

          {/* Filler Word Analysis */}
          <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-2xl space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-base">🎙️</span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Toastmasters Filler Word Detection
              </h4>
            </div>
            <p className="text-xs text-amber-950/80">
              {evaluation.fillerWordsCount === 0
                ? "Fantastic job! You spoke smoothly without using filler words like 'um', 'uh', or 'like'."
                : `Detected ${evaluation.fillerWordsCount} filler pause(s): ${evaluation.detectedFillerWords.map(w => `"${w}"`).join(", ")}. Practice replacing vocal fillers with brief silent pauses.`}
            </p>
          </div>

          {/* Strengths & Improvements Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-[#1A1C1E]/5 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#4A7C59] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Key Strengths
              </h4>
              <ul className="space-y-2 text-xs text-[#1A1C1E]/80">
                {evaluation.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#4A7C59] font-bold">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas to Improve */}
            <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-[#1A1C1E]/5 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-700 flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Areas for Growth
              </h4>
              <ul className="space-y-2 text-xs text-[#1A1C1E]/80">
                {evaluation.areasToImprove.map((area, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-700 font-bold">•</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Next Challenge Tip */}
          <div className="bg-[#1A1C1E] text-white p-6 rounded-2xl flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-[#4A7C59] font-bold">
                Next Challenge Tip
              </span>
              <p className="text-sm font-serif italic text-white/90">
                "{evaluation.nextChallengeTip}"
              </p>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex justify-end gap-4 pt-2">
            <button
              onClick={loadNewTopic}
              className="bg-[#1A1C1E] hover:bg-[#2d3034] text-white px-8 py-3.5 rounded-full font-bold uppercase tracking-wider text-xs flex items-center gap-2 transition-colors shadow-md cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#4A7C59]" />
              <span>Try Another Table Topic 🎲</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
