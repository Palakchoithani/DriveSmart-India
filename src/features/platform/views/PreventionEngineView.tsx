"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { Mic, MessageSquare, Play, Square, Loader2, Sparkles, AlertTriangle, ShieldCheck } from "lucide-react";
import { ThemeMode } from "../types";
import { useDemo } from "../providers/DemoProvider";
import { classNames } from "../utils";

type PreventionEngineViewProps = {
  theme: ThemeMode;
};

type CoachingSession = {
  id: string;
  driver: string;
  topic: string;
  riskReduced: number;
  duration: string;
  status: "completed" | "active" | "queued";
};

const MOCK_SESSIONS: CoachingSession[] = [
  { id: "cs-101", driver: "P-4402 (Logistics)", topic: "Tailgating & Harsh Braking", riskReduced: 34, duration: "4m 12s", status: "completed" },
  { id: "cs-102", driver: "T-9921 (Cab)", topic: "Fatigue & Night Driving", riskReduced: 41, duration: "6m 05s", status: "completed" },
  { id: "cs-103", driver: "P-8812 (Private)", topic: "Intersection Speed Management", riskReduced: 0, duration: "--", status: "active" },
];

export default function PreventionEngineView({ theme }: PreventionEngineViewProps) {
  const isLight = theme === "light";
  const { demoActive, currentStep, location, score } = useDemo();
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [activeSession, setActiveSession] = useState<CoachingSession | null>(MOCK_SESSIONS[2]);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [chatLog, setChatLog] = useState<{role: "ai"|"driver", text: string}[]>([
    { role: "ai", text: "Hello. I noticed a 15% increase in your approach speeds at the last three traffic signals. How are you feeling today?" }
  ]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog, isProcessing, isListening]);

  // React to demo steps by injecting cinematic AI coach messages
  useEffect(() => {
    if (!demoActive) return;

    if (currentStep === "CROSSING_BORDER") {
      const msg = "Entering Maharashtra. Adjusting speed limits and recommending seatbelt checks.";
      setChatLog((prev) => [...prev, { role: "ai", text: msg }]);
      speakAI(msg);
    }

    if (currentStep === "OVERSPEEDING_WARNING") {
      const msg = "Warning: Overspeeding detected in this corridor. Please reduce speed to avoid high-risk curves.";
      setChatLog((prev) => [...prev, { role: "ai", text: msg }]);
      speakAI(msg);
    }

    if (currentStep === "RISKY_BEHAVIOR") {
      const msg = `Detected risky driving. Safety score dropping to ${score}. Initiating corrective coaching.`;
      setChatLog((prev) => [...prev, { role: "ai", text: msg }]);
      speakAI(msg);
    }

    if (currentStep === "CRASH_DETECTED") {
      const msg = "Critical impact detected. Attempting contact and preparing emergency dispatch.";
      setChatLog((prev) => [...prev, { role: "ai", text: msg }]);
      speakAI(msg);
    }
  }, [demoActive, currentStep]);

  // Handle Text-to-Speech (TTS)
  const speakAI = (text: string) => {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    // Optional: tweak voice settings
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  // Handle Speech-to-Text (STT) and LLM calling
  const startListening = () => {
    // @ts-ignore - Vendor prefixes for Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support the Web Speech API. Please use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      setChatLog(prev => [...prev, { role: "driver", text: transcript }]);
      setIsListening(false);
      setIsProcessing(true);

      try {
        // Send driver speech to our Next.js LLM API route
        const response = await fetch('/api/copilot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: transcript })
        });
        const data = await response.json();
        
        if (data.reply) {
          setChatLog(prev => [...prev, { role: "ai", text: data.reply }]);
          speakAI(data.reply); // Read response back securely out loud
        }
      } catch (error) {
        console.error("AI Error:", error);
      } finally {
        setIsProcessing(false);
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      setIsProcessing(false);
    };

    recognition.start();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>
          AI Prevention Engine
        </p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>
          Pre-crime mobility coaching.
        </h1>
        <p className={classNames("max-w-2xl text-sm leading-relaxed", isLight ? "text-[#4B5563]" : "text-slate-400")}>
          Conversational agent engaging drivers to intercept violations before enforcement is necessary. Let AI build safer drivers without punitive action.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <article className={classNames("flex flex-col rounded-xl border p-5", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-800 bg-slate-900")}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={classNames("font-semibold flex items-center gap-2", isLight ? "text-[#0B1324]" : "text-slate-100")}>
              <Mic className="h-5 w-5 text-blue-500" />
              Live Coaching: {activeSession?.driver}
            </h2>
            <span className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full border border-blue-200 dark:border-blue-800">
              <Sparkles className="h-3 w-3" /> AI Active
            </span>
          </div>
          
          <div className={classNames("flex-1 rounded-lg border p-4 overflow-y-auto space-y-4 mb-4 h-[350px] max-h-[350px]", isLight ? "bg-[#F8FAFC] border-[#E5E7EB]" : "bg-slate-950 border-slate-800")}>
            {chatLog.map((msg, i) => (
              <div key={i} className={classNames("p-3 rounded-lg text-sm max-w-[85%]", msg.role === "ai" ? classNames("mr-auto", isLight ? "bg-white border text-slate-800" : "bg-slate-800 border-slate-700 text-slate-200") : classNames("ml-auto bg-blue-600 text-white"))}>
                <p className="font-semibold text-xs mb-1 opacity-70">{msg.role === "ai" ? "Safety Copilot" : "Driver"}</p>
                <p className="leading-relaxed">{msg.text}</p>
              </div>
            ))}
            {(isListening || isProcessing) && (
              <div className="flex items-center gap-2 text-xs text-slate-500 animate-pulse mt-2">
                <Loader2 className="h-3 w-3 animate-spin" /> {isListening ? "Listening..." : "Synthesizing AI Response..."}
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          
          <div className="mt-auto flex justify-between items-center gap-4">
            <button 
              onClick={startListening}
              disabled={isListening || isProcessing}
              className={classNames(
                "flex-1 flex justify-center items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all text-white",
                !isListening && !isProcessing ? "bg-blue-600 hover:bg-blue-500 shadow-sm" : "bg-slate-400 cursor-not-allowed dark:bg-slate-700"
              )}
            >
              {isListening ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              {isListening ? "Recording Audio..." : "Start IRL Voice Coach"}
            </button>
          </div>
        </article>

        <div className="space-y-4">
          <h3 className={classNames("text-sm font-semibold", isLight ? "text-slate-800" : "text-slate-200")}>Recent Coaching Interventions</h3>
          {MOCK_SESSIONS.map((session) => (
            <div key={session.id} className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-800 bg-slate-900")}>
              <div className="flex items-start justify-between">
                <div>
                  <p className={classNames("font-medium", isLight ? "text-slate-900" : "text-slate-100")}>{session.topic}</p>
                  <p className={classNames("text-xs mt-1", isLight ? "text-slate-500" : "text-slate-400")}>Driver: {session.driver} • {session.duration}</p>
                </div>
                {session.status === "completed" ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    -{session.riskReduced}% Risk
                  </span>
                ) : (
                  <span className="flex flex-col items-end gap-1 text-xs font-semibold text-amber-600 dark:text-amber-500">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Active Alert
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}