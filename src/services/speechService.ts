// Speech Recognition & Speech Synthesis Web API Wrapper with Graceful Fallbacks

type SpeechRecognitionCallback = (transcript: string, isFinal: boolean) => void;
type SpeechErrorCallback = (error: string) => void;

interface SpeechRecognitionOptions {
  onResult: SpeechRecognitionCallback;
  onError?: SpeechErrorCallback;
  onEnd?: () => void;
  lang?: string;
}

export class SpeechService {
  private recognition: any = null;
  private isListening: boolean = false;
  private synthesis: SpeechSynthesis | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
      }
      if ("speechSynthesis" in window) {
        this.synthesis = window.speechSynthesis;
      }
    }
  }

  public isSpeechSupported(): boolean {
    return !!this.recognition;
  }

  public startListening(options: SpeechRecognitionOptions): boolean {
    if (!this.recognition) {
      if (options.onError) {
        options.onError("Speech recognition is not supported in this browser. You can type your response instead!");
      }
      return false;
    }

    try {
      this.recognition.lang = options.lang || "en-US";

      this.recognition.onresult = (event: any) => {
        let interimTranscript = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const currentText = finalTranscript || interimTranscript;
        options.onResult(currentText, !!finalTranscript);
      };

      this.recognition.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
        if (options.onError) {
          if (event.error === "not-allowed" || event.error === "permission-denied") {
            options.onError("Microphone access was denied or unavailable. Please enable microphone permissions or use typed input.");
          } else {
            options.onError(`Speech error: ${event.error}`);
          }
        }
        this.isListening = false;
      };

      this.recognition.onend = () => {
        this.isListening = false;
        if (options.onEnd) {
          options.onEnd();
        }
      };

      this.recognition.start();
      this.isListening = true;
      return true;
    } catch (err: any) {
      console.error("Failed to start speech recognition:", err);
      if (options.onError) {
        options.onError("Could not start microphone. You can type your response!");
      }
      return false;
    }
  }

  public stopListening(): void {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        console.error(e);
      }
      this.isListening = false;
    }
  }

  public speak(text: string, onEnd?: () => void): void {
    if (!this.synthesis) return;

    // Stop any ongoing speech
    this.synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95; // Friendly conversational speed
    utterance.pitch = 1.0;
    utterance.lang = "en-US";

    // Try to pick an English voice
    const voices = this.synthesis.getVoices();
    const naturalVoice = voices.find(
      (v) => v.lang.startsWith("en") && (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Samantha"))
    ) || voices.find((v) => v.lang.startsWith("en"));

    if (naturalVoice) {
      utterance.voice = naturalVoice;
    }

    if (onEnd) {
      utterance.onend = onEnd;
    }

    this.synthesis.speak(utterance);
  }

  public stopSpeaking(): void {
    if (this.synthesis) {
      this.synthesis.cancel();
    }
  }
}

export const speechService = new SpeechService();
