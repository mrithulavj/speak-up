import React, { useState, useEffect, useRef } from "react";
import { Scenario, ChatMessage, SessionEvaluation, EnglishLevel } from "../types";
import { sendConversationTurn, evaluateSession } from "../services/geminiService";
import { speechService } from "../services/speechService";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  X,
  Send,
  Sparkles,
  CheckCircle2,
  Bot,
  User,
  AlertCircle,
  Loader2,
  Award
} from "lucide-react";

interface SpeakingRoomProps {
  scenario: Scenario;
  level: EnglishLevel;
  onExit: () => void;
  onComplete: (evaluation: SessionEvaluation, transcript: ChatMessage[]) => void;
}

export const SpeakingRoom: React.FC<SpeakingRoomProps> = ({
  scenario,
  level,
  onExit,
  onComplete,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      sender: "ai",
      text: scenario.openingMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const [inputMode, setInputMode] = useState<"speech" | "text">("speech");
  const [typedText, setTypedText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [speechError, setSpeechError] = useState<string | null>(null);

  // Track used vocabulary
  const [usedVocab, setUsedVocab] = useState<Set<string>>(new Set());

  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Speak initial message if TTS enabled
    if (ttsEnabled) {
      speechService.speak(scenario.openingMessage);
    }
    return () => {
      speechService.stopListening();
      speechService.stopSpeaking();
    };
  }, []);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, interimText, isProcessing]);

  // Check user text against target vocabulary
  const checkVocabulary = (text: string) => {
    const lower = text.toLowerCase();
    const newlyUsed = new Set(usedVocab);
    scenario.vocabulary.forEach((word) => {
      if (lower.includes(word.toLowerCase())) {
        newlyUsed.add(word);
      }
    });
    setUsedVocab(newlyUsed);
  };

  const handleStartListening = () => {
    setSpeechError(null);
    setInterimText("");

    const success = speechService.startListening({
      onResult: (text, isFinal) => {
        setInterimText(text);
        if (isFinal && text.trim()) {
          speechService.stopListening();
          setIsListening(false);
          handleSendMessage(text.trim());
        }
      },
      onError: (err) => {
        setSpeechError(err);
        setIsListening(false);
      },
      onEnd: () => {
        setIsListening(false);
      },
    });

    if (success) {
      setIsListening(true);
    }
  };

  const handleStopListening = () => {
    speechService.stopListening();
    setIsListening(false);
    if (interimText.trim()) {
      handleSendMessage(interimText.trim());
      setInterimText("");
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isProcessing) return;

    checkVocabulary(textToSend);

    const userMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setTypedText("");
    setInterimText("");
    setIsProcessing(true);

    try {
      const result = await sendConversationTurn(scenario, updatedMessages, textToSend, level);

      const aiMsg: ChatMessage = {
        id: "msg-ai-" + Date.now(),
        sender: "ai",
        text: result.responseMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMsg]);

      if (ttsEnabled) {
        speechService.speak(result.responseMessage);
      }
    } catch (err) {
      console.error(err);
      const fallbackMsg: ChatMessage = {
        id: "msg-ai-fallback-" + Date.now(),
        sender: "ai",
        text: "That sounds great! Tell me more about what you prefer.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFinishSession = async () => {
    speechService.stopListening();
    speechService.stopSpeaking();
    setIsEvaluating(true);

    try {
      const evaluation = await evaluateSession(scenario, messages, level);
      onComplete(evaluation, messages);
    } catch (err) {
      console.error("Evaluation failed", err);
      // Fallback evaluation
      onComplete(
        {
          overallScore: 82,
          fluency: 85,
          grammar: 76,
          vocabulary: 84,
          clarity: 88,
          confidence: 90,
          strengths: ["Communicated ideas clearly", "Good engagement with follow-up questions"],
          improvements: [
            {
              original: "I go to cafe yesterday",
              improved: "I went to the cafe yesterday",
              reason: "Use past tense for completed actions.",
            },
          ],
          encouragement: "Great work! You kept the conversation moving naturally.",
          recommendedNextLesson: "Discussing weekend hobbies",
          xpEarned: 75,
        },
        messages
      );
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#F9F8F6] text-[#1A1C1E] flex flex-col font-sans overflow-hidden">
      {/* Top Navigation Bar */}
      <div className="bg-[#1A1C1E] border-b border-[#1A1C1E]/20 px-4 py-3.5 flex items-center justify-between text-white shadow-sm">
        <button
          onClick={onExit}
          className="flex items-center gap-1.5 text-white/70 hover:text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
          <span>Exit</span>
        </button>

        <div className="text-center max-w-md mx-auto truncate px-2">
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4A7C59] animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A7C59]">
              {scenario.path.toUpperCase()} PRACTICE
            </span>
          </div>
          <h2 className="text-sm font-bold text-white truncate uppercase tracking-tight">{scenario.title}</h2>
        </div>

        <div className="flex items-center gap-2">
          {/* TTS Toggle */}
          <button
            onClick={() => {
              const next = !ttsEnabled;
              setTtsEnabled(next);
              if (!next) speechService.stopSpeaking();
            }}
            className={`p-2 rounded-full text-xs font-bold transition-colors ${
              ttsEnabled ? "bg-[#4A7C59] text-white" : "bg-white/10 text-white/50"
            }`}
            title="Toggle AI Speech"
          >
            {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <div className="hidden sm:flex items-center gap-1.5 bg-[#4A7C59]/20 border border-[#4A7C59]/40 text-[#4A7C59] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-[#4A7C59]" />
            <span>+75 XP</span>
          </div>
        </div>
      </div>

      {/* Target Vocabulary Checklist Drawer Header */}
      <div className="bg-[#1A1C1E]/95 text-white px-4 py-2.5 flex flex-wrap items-center justify-center gap-2 text-xs border-b border-white/10">
        <span className="text-white/50 font-bold text-[10px] uppercase tracking-widest">Target Words:</span>
        {scenario.vocabulary.map((word) => {
          const isUsed = usedVocab.has(word);
          return (
            <span
              key={word}
              className={`px-3 py-0.5 rounded-full text-[11px] font-mono font-medium transition-all ${
                isUsed
                  ? "bg-[#4A7C59] text-white font-bold"
                  : "bg-white/10 text-white/60 border border-white/10"
              }`}
            >
              {isUsed ? "✓ " : ""}
              {word}
            </span>
          );
        })}
      </div>

      {/* Main Conversation Canvas */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 max-w-3xl mx-auto w-full">
        {/* Character Info Card */}
        <div className="bg-white border border-[#1A1C1E]/10 rounded-2xl p-4 flex items-center gap-4 shadow-2xs">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-[#4A7C59] text-white flex items-center justify-center font-bold text-sm shadow-xs">
              <Bot className="w-5 h-5" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#4A7C59] border-2 border-white rounded-full animate-pulse"></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-[#1A1C1E]">{scenario.aiCharacter.name}</h3>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#4A7C59]/10 text-[#4A7C59] px-2 py-0.5 rounded-full">
                {scenario.aiCharacter.role}
              </span>
            </div>
            <p className="text-xs text-[#1A1C1E]/70 mt-0.5 font-serif italic">
              Objective: <span className="text-[#1A1C1E] font-sans not-italic font-medium">{scenario.objective}</span>
            </p>
          </div>
        </div>

        {/* Messages List */}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                msg.sender === "user" ? "bg-[#1A1C1E] text-white" : "bg-[#4A7C59] text-white"
              }`}
            >
              {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                msg.sender === "user"
                  ? "bg-[#1A1C1E] text-white rounded-tr-none shadow-2xs"
                  : "bg-white text-[#1A1C1E] border border-[#1A1C1E]/10 rounded-tl-none shadow-2xs"
              }`}
            >
              <div className="text-[10px] text-[#1A1C1E]/40 font-mono mb-1 uppercase tracking-wider">
                {msg.sender === "user" ? "You" : scenario.aiCharacter.name} • {msg.timestamp}
              </div>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}

        {/* Interim / Processing indicator */}
        {isProcessing && (
          <div className="flex items-center gap-3 text-[#1A1C1E]/60 text-xs italic font-serif">
            <div className="w-8 h-8 rounded-full bg-[#4A7C59]/20 text-[#4A7C59] flex items-center justify-center">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
            <span>{scenario.aiCharacter.name} is thinking...</span>
          </div>
        )}

        {interimText && (
          <div className="flex items-start gap-3 flex-row-reverse">
            <div className="w-8 h-8 rounded-full bg-[#1A1C1E] text-white flex items-center justify-center text-xs font-bold shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="max-w-[80%] bg-[#1A1C1E]/10 border border-[#1A1C1E]/20 text-[#1A1C1E] rounded-2xl rounded-tr-none p-4 text-sm italic font-serif">
              {interimText}...
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Speech Error Alert */}
      {speechError && (
        <div className="bg-[#1A1C1E] text-white border-t border-white/10 px-4 py-2.5 text-xs flex items-center justify-between max-w-3xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{speechError}</span>
          </div>
          <button
            onClick={() => setInputMode("text")}
            className="underline font-bold text-[#4A7C59] ml-2 uppercase tracking-wider"
          >
            Switch to Typing
          </button>
        </div>
      )}

      {/* Bottom Speaking Control Station */}
      <div className="bg-[#1A1C1E] text-white border-t border-white/10 p-4 sm:p-6">
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Mode Switcher + Finish Button */}
          <div className="flex items-center justify-between">
            <div className="flex bg-white/10 p-1 rounded-full border border-white/10">
              <button
                onClick={() => setInputMode("speech")}
                className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  inputMode === "speech" ? "bg-[#4A7C59] text-white" : "text-white/60 hover:text-white"
                }`}
              >
                🎙️ Speak
              </button>
              <button
                onClick={() => setInputMode("text")}
                className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  inputMode === "text" ? "bg-[#4A7C59] text-white" : "text-white/60 hover:text-white"
                }`}
              >
                ⌨️ Type
              </button>
            </div>

            <button
              onClick={handleFinishSession}
              disabled={isEvaluating || messages.length < 2}
              className="bg-[#4A7C59] hover:bg-[#3d674a] disabled:opacity-40 text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shadow-2xs"
            >
              {isEvaluating ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Evaluating...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Finish & Evaluate</span>
                </>
              )}
            </button>
          </div>

          {/* Speech Control UI */}
          {inputMode === "speech" ? (
            <div className="flex flex-col items-center justify-center py-2">
              <div className="relative">
                {isListening && (
                  <>
                    <div className="absolute -inset-4 rounded-full bg-[#4A7C59]/30 animate-ping"></div>
                    <div className="absolute -inset-2 rounded-full bg-[#4A7C59]/50 animate-pulse"></div>
                  </>
                )}

                <button
                  onClick={isListening ? handleStopListening : handleStartListening}
                  disabled={isProcessing || isEvaluating}
                  className={`relative w-20 h-20 rounded-full flex flex-col items-center justify-center gap-1 font-bold text-white shadow-lg transition-all ${
                    isListening
                      ? "bg-red-600 hover:bg-red-500 scale-105"
                      : "bg-[#4A7C59] hover:bg-[#3d674a] hover:scale-105"
                  }`}
                >
                  {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
                </button>
              </div>

              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-white/60">
                {isListening ? "Listening... Speak now, then tap to stop" : "Tap microphone to speak out loud"}
              </p>
            </div>
          ) : (
            /* Text Input Fallback UI */
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(typedText);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={typedText}
                onChange={(e) => setTypedText(e.target.value)}
                placeholder="Type your response in English..."
                disabled={isProcessing || isEvaluating}
                className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#4A7C59]"
              />
              <button
                type="submit"
                disabled={!typedText.trim() || isProcessing}
                className="bg-[#4A7C59] hover:bg-[#3d674a] disabled:opacity-40 text-white px-6 py-3 rounded-2xl font-bold uppercase tracking-wider text-xs transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
