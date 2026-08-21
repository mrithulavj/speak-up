import React, { useState, useEffect, useRef } from "react";
import { UserProfile, WordOfTheDay, WordEvaluationResult } from "../types";
import { generateWordOfTheDay, evaluateWordOfTheDay } from "../services/geminiService";
import { recordWordOfTheDayMastery } from "../services/storageService";
import {
  Mic,
  MicOff,
  Sparkles,
  Award,
  CheckCircle2,
  Volume2,
  Flame,
  RotateCcw,
  BookOpen,
  Sprout,
  HelpCircle,
  Check
} from "lucide-react";

interface WordOfTheDayViewProps {
  profile: UserProfile;
  onProfileUpdate: (updatedProfile: UserProfile) => void;
  onNavigateToGarden?: () => void;
}

export const WordOfTheDayView: React.FC<WordOfTheDayViewProps> = ({
  profile,
  onProfileUpdate,
  onNavigateToGarden,
}) => {
  const [wordData, setWordData] = useState<WordOfTheDay | null>(null);
  const [loadingWord, setLoadingWord] = useState(false);

  // User speech / input state
  const [userSentence, setUserSentence] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Evaluation state
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<WordEvaluationResult | null>(null);

  useEffect(() => {
    loadWord();
  }, [profile.englishLevel]);

  const loadWord = async () => {
    setLoadingWord(true);
    setEvaluation(null);
    setUserSentence("");
    try {
      const data = await generateWordOfTheDay(
        profile.englishLevel,
        profile.wordsLearned || []
      );
      setWordData(data);
    } catch (err) {
      console.error("Failed to load word of the day:", err);
      setWordData({
        word: "Articulate",
        wordType: "Adjective",
        definition: "Able to express ideas clearly and effectively.",
        pronunciation: "/ɑːrˈtɪk.jə.lət/",
        exampleSentence: "She gave an articulate explanation during the presentation.",
        difficulty: profile.englishLevel,
        usageTip: "'Articulate' is often used to describe a person, speaker, explanation, or idea.",
        speakingPrompt: "Create and speak one original sentence using the word 'articulate'."
      });
    } finally {
      setLoadingWord(false);
    }
  };

  // Speech Recognition Setup
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: any) => {
        let text = "";
        for (let i = 0; i < event.results.length; i++) {
          text += event.results[i][0].transcript + " ";
        }
        setUserSentence(text.trim());
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
    } else {
      setIsRecording(true);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          console.warn("Rec start error:", e);
        }
      }
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleEvaluateSentence = async () => {
    if (!userSentence.trim() || !wordData) return;

    setIsEvaluating(true);
    try {
      const result = await evaluateWordOfTheDay(
        wordData.word,
        wordData.definition,
        userSentence,
        profile.englishLevel
      );

      setEvaluation(result);

      if (result.wordUsedCorrectly) {
        // Record word mastery in profile & garden
        const updatedProfile = recordWordOfTheDayMastery(
          {
            word: wordData.word,
            wordType: wordData.wordType,
            definition: wordData.definition,
            exampleSentence: wordData.exampleSentence,
            usageTip: wordData.usageTip,
          },
          result.xpEarned || 30
        );
        onProfileUpdate(updatedProfile);
      }
    } catch (err) {
      console.error("Failed evaluating sentence:", err);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Editorial Title Banner */}
      <div className="bg-[#4A7C59]/10 border border-[#4A7C59]/20 p-6 sm:p-8 rounded-3xl space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-[#4A7C59] text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
            Word of the Day 🌱
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#4A7C59]">
            Learn it. Say it. Own it.
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1C1E] tracking-tight">
          Daily Vocabulary Challenge
        </h2>
        <p className="text-sm sm:text-base text-[#1A1C1E]/80 font-serif italic leading-relaxed">
          Master 1 high-impact English word every day. Gemini evaluates how naturally you use the word in an original spoken sentence.
        </p>
      </div>

      {/* Vocabulary Streak Bar */}
      <div className="bg-white border border-[#1A1C1E]/10 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#4A7C59]/10 flex items-center justify-center text-[#4A7C59]">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1C1E]/50 block">
              Vocabulary Streak
            </span>
            <span className="text-sm font-extrabold text-[#1A1C1E]">
              📚 {profile.vocabularyStreak || 12} Days • {profile.wordGarden?.length || 4} Words Planted in Garden
            </span>
          </div>
        </div>

        {onNavigateToGarden && (
          <button
            onClick={onNavigateToGarden}
            className="text-xs font-bold uppercase tracking-wider text-[#4A7C59] hover:underline flex items-center gap-1"
          >
            <span>View My Word Garden 🌱</span>
          </button>
        )}
      </div>

      {/* Main Word Card */}
      <div className="bg-white border border-[#1A1C1E]/10 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xs">
        <div className="flex items-center justify-between border-b border-[#1A1C1E]/10 pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1A1C1E]/60 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#4A7C59]" />
            Target Vocabulary
          </span>
          <button
            onClick={loadWord}
            disabled={loadingWord || isEvaluating}
            className="text-xs font-bold uppercase tracking-wider text-[#4A7C59] hover:underline flex items-center gap-1 disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Generate New Word</span>
          </button>
        </div>

        {loadingWord ? (
          <div className="space-y-4 animate-pulse py-6">
            <div className="h-10 bg-[#1A1C1E]/10 rounded-2xl w-1/3"></div>
            <div className="h-4 bg-[#1A1C1E]/10 rounded-xl w-2/3"></div>
            <div className="h-4 bg-[#1A1C1E]/10 rounded-xl w-1/2"></div>
          </div>
        ) : (
          wordData && (
            <div className="space-y-6">
              {/* Word Title & Pronunciation */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#1A1C1E]/5 pb-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-4xl sm:text-5xl font-serif italic text-[#1A1C1E]">
                      {wordData.word}
                    </h3>
                    <span className="text-sm font-semibold uppercase tracking-wider text-[#4A7C59] bg-[#4A7C59]/10 px-3 py-1 rounded-full">
                      {wordData.wordType}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-2 text-xs font-mono text-[#1A1C1E]/60">
                    <span>{wordData.pronunciation}</span>
                    <button
                      onClick={() => speakText(wordData.word)}
                      className="text-[#4A7C59] hover:text-[#3d674a] transition-colors p-1"
                      title="Listen to pronunciation"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <span className="text-xs font-bold uppercase tracking-widest opacity-40">
                  Level: {wordData.difficulty}
                </span>
              </div>

              {/* Definition & Example */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#F9F8F6] p-5 rounded-2xl border border-[#1A1C1E]/5 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1C1E]/50 block">
                    Definition
                  </span>
                  <p className="text-sm text-[#1A1C1E] font-medium leading-relaxed">
                    {wordData.definition}
                  </p>
                </div>

                <div className="bg-[#F9F8F6] p-5 rounded-2xl border border-[#1A1C1E]/5 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1C1E]/50 block">
                    Example Sentence
                  </span>
                  <p className="text-sm text-[#1A1C1E] font-serif italic leading-relaxed">
                    "{wordData.exampleSentence}"
                  </p>
                </div>
              </div>

              {/* Usage Tip */}
              {wordData.usageTip && (
                <div className="bg-[#4A7C59]/5 border border-[#4A7C59]/20 p-4 rounded-2xl text-xs text-[#1A1C1E]/80 flex items-start gap-2">
                  <span className="text-[#4A7C59] font-bold">💡 Tip:</span>
                  <span>{wordData.usageTip}</span>
                </div>
              )}

              {/* Speaking Challenge Box */}
              <div className="bg-[#1A1C1E] text-white p-6 sm:p-8 rounded-3xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#4A7C59]">
                    Speaking Challenge 🎙️
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-[#4A7C59]/20 text-[#4A7C59] px-2.5 py-1 rounded-full">
                    +30 XP Available
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white">
                  "{wordData.speakingPrompt || `Create and speak one original sentence using '${wordData.word}'.`}"
                </h4>

                {/* Microphone Record Button */}
                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <button
                    onClick={toggleRecording}
                    className={`w-full sm:w-auto px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-3 transition-all cursor-pointer shadow-md ${
                      isRecording
                        ? "bg-red-500 text-white animate-pulse"
                        : "bg-[#4A7C59] hover:bg-[#3d674a] text-white"
                    }`}
                  >
                    {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                    <span>{isRecording ? "Listening... (Click To Stop)" : "Use This Word 🎙️"}</span>
                  </button>

                  <span className="text-xs text-white/60 font-serif italic">
                    {isRecording ? "Speak your original sentence clearly..." : "Or type your sentence below"}
                  </span>
                </div>

                {/* Spoken Text Area Input */}
                <div className="space-y-2 pt-2">
                  <textarea
                    value={userSentence}
                    onChange={(e) => setUserSentence(e.target.value)}
                    placeholder={`e.g. She gave an articulate presentation to the entire executive team...`}
                    rows={3}
                    className="w-full bg-white/10 border border-white/20 text-white rounded-2xl p-4 text-xs focus:outline-none focus:border-[#4A7C59] leading-relaxed"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleEvaluateSentence}
                    disabled={!userSentence.trim() || isEvaluating}
                    className="bg-white hover:bg-stone-100 text-[#1A1C1E] px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-40 cursor-pointer shadow-md"
                  >
                    {isEvaluating ? "Evaluating Usage..." : "Evaluate My Sentence ✨"}
                  </button>
                </div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Evaluation Result Modal / Display */}
      {evaluation && (
        <div className="bg-white border border-[#1A1C1E]/10 p-6 sm:p-8 rounded-3xl space-y-6 shadow-md animate-fade-in">
          <div
            className={`p-6 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
              evaluation.wordUsedCorrectly
                ? "bg-[#4A7C59]/10 border-[#4A7C59]/30 text-[#1A1C1E]"
                : "bg-amber-500/10 border-amber-500/30 text-[#1A1C1E]"
            }`}
          >
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#4A7C59] flex items-center gap-1.5 justify-center sm:justify-start">
                <Sparkles className="w-4 h-4" /> {evaluation.feedbackHeadline}
              </span>
              <p className="text-sm font-medium">
                {evaluation.feedbackBody}
              </p>
            </div>

            <div className="bg-[#4A7C59] text-white px-5 py-3 rounded-2xl text-center shrink-0 shadow-sm">
              <span className="block text-2xl font-extrabold">+{evaluation.xpEarned} XP</span>
              <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">
                🌱 Added to Garden
              </span>
            </div>
          </div>

          {/* Scores Breakdown */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5">
              <span className="block text-[10px] font-bold uppercase opacity-50 mb-1">
                Word Spoken
              </span>
              <span className="text-lg font-bold text-[#4A7C59]">
                {evaluation.wordSpoken ? "Yes ✓" : "No ✗"}
              </span>
            </div>

            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5">
              <span className="block text-[10px] font-bold uppercase opacity-50 mb-1">
                Contextual Usage
              </span>
              <span className="text-lg font-bold text-[#4A7C59]">
                {evaluation.wordUsedCorrectly ? "Correct ✓" : "Review 💡"}
              </span>
            </div>

            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/5">
              <span className="block text-[10px] font-bold uppercase opacity-50 mb-1">
                Clarity Score
              </span>
              <span className="text-lg font-bold text-[#1A1C1E]">
                {evaluation.clarityScore}%
              </span>
            </div>
          </div>

          {evaluation.correction && (
            <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#1A1C1E]/10 text-xs space-y-1">
              <span className="font-bold uppercase tracking-wider text-amber-700 block text-[10px]">
                Suggested Improvement
              </span>
              <p className="font-serif italic text-[#1A1C1E]">
                "{evaluation.correction}"
              </p>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={loadWord}
              className="bg-[#1A1C1E] hover:bg-[#2d3034] text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Learn Next Word 🌱
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
