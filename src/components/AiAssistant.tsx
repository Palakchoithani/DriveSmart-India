"use client";

import { useState, useEffect, useRef } from "react";
import { useDemo } from "@/features/platform/providers/DemoProvider";
import { Sparkles, MessageSquare, Send, X, ArrowRight, ShieldCheck, Cpu, Mic, Loader2 } from "lucide-react";

interface Message {
  sender: "user" | "ai";
  text: string;
  confidence?: number;
  suggestions?: string[];
}

const LEGAL_DB: Record<string, { answer: string; confidence: number; suggestions?: string[] }> = {
  "maharashtra": {
    answer: "Entering **Maharashtra** requires a valid speed limit sticker on commercial trucks. Speed limit for M1 cars is **120 km/h** on expressways, and **100 km/h** on national highways. Note: Maharashtra police has active digital interceptor vehicles mapping speed violators on the Pune-Mumbai Expressway.",
    confidence: 97,
    suggestions: ["Pune-Mumbai Expressway rules", "PUC compliance validity in MH"]
  },
  "delhi": {
    answer: "Entering **Delhi (NCR)** has strict pollution norms. Stage IV (GRAP-4) diesel vehicles are banned when AQI exceeds 400. **Green Tax (ECC)** is collected automatically at toll borders. Speed limit inside city limits is strictly capped at **50-70 km/h** with automated radar speed traps active 24/7.",
    confidence: 99,
    suggestions: ["Delhi Green Tax limits", "GRAP emission compliance status"]
  },
  "karnataka": {
    answer: "In **Karnataka**, wearing seatbelts is mandatory for both front and rear passengers. State highway speed limits are **80 km/h** and NH limits are **100 km/h**. Road tax is strictly audited for out-of-state vehicles staying longer than 11 months.",
    confidence: 95,
    suggestions: ["Out-of-state vehicle road tax", "Seatbelt fines in Bangalore"]
  },
  "rajasthan": {
    answer: "In **Rajasthan**, speed limits on state highways are **80 km/h**. High-risk animal crossing zones exist on NH-8 (Jaipur-Delhi corridor). Interceptor vans are deployed near tourist entry routes (Udaipur/Jaisalmer) checking for heavy vehicle overloading.",
    confidence: 94,
    suggestions: ["Jaipur bypass limits", "Toll rules for Delhi-Mumbai Expressway"]
  },
  "default": {
    answer: "DriveSmart AI Engine recommends checking specific state guidelines: \n- **Delhi NCR**: GRAP compliance norms apply.\n- **Maharashtra**: Speed limits strictly enforced on Pune-Mumbai Expressway (100km/h).\n- **Karnataka**: Mandates seatbelts for all passengers.\n\nPlease type a specific state name (e.g., 'Delhi', 'Maharashtra', 'Karnataka') to get regional legal compliance details.",
    confidence: 90
  }
};

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Namaste! I am the **DriveSmart compliance advisor**. Ask me about traffic rules, speed limits, toll taxes, or pollution norms across Indian states.",
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [listening, setListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const recognitionRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  let demoActive = false;
  let currentStep: any = "IDLE";
  let location = "";
  let score = 0;

  try {
    // try to read demo context if available (non-fatal if not)
    const demo = useDemo();
    demoActive = demo.demoActive;
    currentStep = demo.currentStep;
    location = demo.location;
    score = demo.score;
  } catch (e) {
    // No DemoProvider in this layout — continue with defaults
  }

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text: textToSend }]);
    setInput("");
    setIsTyping(true);

    try {
      const payload = {
        message: textToSend,
        context: {
          demoActive,
          currentStep,
          location,
          score,
        },
      };

      const res = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.error) {
        setMessages((prev) => [...prev, { sender: "ai", text: "AI temporarily unavailable." }]);
      } else if (data.reply) {
        setMessages((prev) => [...prev, { sender: "ai", text: data.reply }]);
      } else {
        setMessages((prev) => [...prev, { sender: "ai", text: "I couldn't process that right now." }]);
      }
    } catch (err) {
      console.error("Copilot error:", err);
      setMessages((prev) => [...prev, { sender: "ai", text: "AI connection failed." }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Voice: start/stop using Web Speech API
  const startListening = () => {
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceSupported(false);
      setMessages((prev) => [...prev, { sender: "ai", text: "Voice not supported in this browser." }]);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-IN";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        // focus input for edit
        setTimeout(() => inputRef.current?.focus(), 50);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event);
        setMessages((prev) => [...prev, { sender: "ai", text: "Voice recognition error or permission denied." }]);
        setListening(false);
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognition.start();
      recognitionRef.current = recognition;
    } catch (err) {
      console.error("startListening error", err);
      setListening(false);
    }
  };

  const stopListening = () => {
    try {
      recognitionRef.current?.stop();
    } catch (e) {
      // ignore
    }
    setListening(false);
  };

  // Auto-resize textarea
  const handleInputChange = (value: string) => {
    setInput(value);
    if (inputRef.current && inputRef.current instanceof HTMLTextAreaElement) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height = `${Math.min(160, inputRef.current.scrollHeight)}px`;
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-5 py-3.5 bg-navy-900 hover:bg-navy-850 text-white rounded-2xl shadow-xl hover:shadow-navy-900/10 cursor-pointer border border-white/10 group transition-all duration-300"
      >
        <div className="relative">
          <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-brand-blue-500 rounded-full animate-ping"></span>
        </div>
        <span className="text-sm font-semibold tracking-tight">Ask DriveSmart AI</span>
      </button>

      {/* AI Assistant Chat Drawer */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 w-full max-w-md z-50 bg-white border-l border-navy-100 shadow-2xl flex flex-col transition-all duration-300 animate-slide-in">
          {/* Header */}
          <div className="p-6 bg-navy-900 text-white flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-blue-600 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                  DriveSmart Compliance AI
                </h4>
                <p className="text-xs text-navy-300 flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-mint-500" /> Active • Llama-3-Compliance
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-navy-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-navy-50/10">
            {messages.map((msg, index) => (
              <div key={index} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                <div 
                  className={`max-w-[92%] rounded-2xl p-3 sm:p-4 text-sm leading-relaxed break-words shadow-sm ${
                    msg.sender === "user"
                      ? "bg-black text-white font-semibold rounded-tr-none"
                      : "bg-white text-navy-800 border border-navy-100 rounded-tl-none"
                  }`} style={{ wordBreak: 'break-word' }}
                >
                  <p dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                  
                  {msg.confidence && (
                    <div className="mt-2 pt-2 border-t border-navy-50 flex items-center justify-between text-[11px] text-navy-400 font-semibold">
                      <span className="flex items-center gap-1 text-mint-600 bg-mint-50 px-1.5 py-0.5 rounded">
                        <ShieldCheck className="w-3.5 h-3.5" /> Checked
                      </span>
                      <span>Confidence: {msg.confidence}%</span>
                    </div>
                  )}
                </div>

                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.suggestions.map((s, si) => (
                      <button
                        key={si}
                        onClick={() => handleSend(`Tell me about ${s}`)}
                        className="text-xs px-2.5 py-1.5 border border-navy-100 rounded-lg hover:border-brand-blue-500 hover:text-brand-blue-700 bg-white text-navy-500 transition-colors cursor-pointer"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 bg-white border border-navy-100 rounded-xl p-3 max-w-[140px] shadow-sm">
                <Loader2 className="w-4 h-4 animate-spin text-navy-600" />
                <span className="text-sm text-navy-600">Thinking…</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-4 py-3 border-t border-navy-100 bg-white flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            {[
              ["Check speed rules", "What is the speed limit in Maharashtra?"],
              ["Nearby risky zones", "Show nearby risky zones"],
              ["Explain challan", "Explain this challan"],
              ["Safer route", "Suggest a safer route from current location"],
              ["FASTag help", "How do I top up FASTag?"],
              ["Emergency assistance", "I need emergency assistance"]
            ].map(([label, prompt]) => (
              <button
                key={label}
                onClick={() => handleSend(String(prompt))}
                className="text-xs px-3 py-1.5 bg-navy-50 hover:bg-navy-100 text-navy-700 rounded-full cursor-pointer transition-colors"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="sticky bottom-0 px-4 py-3 border-t border-navy-100 bg-white flex items-end gap-2 safe-bottom">
            <div className="flex items-center gap-2 bg-white rounded-2xl border border-navy-100 px-3 py-2 flex-1">
              <button
                onClick={() => (listening ? stopListening() : startListening())}
                aria-pressed={listening}
                className={`p-2 rounded-lg transition-all ${listening ? 'bg-rose-100' : 'bg-white hover:bg-navy-50'}`}
              >
                <div className={`relative ${listening ? 'animate-pulse' : ''}`}>
                  <Mic className={`w-5 h-5 ${listening ? 'text-rose-600' : 'text-navy-600'}`} />
                  {listening && <span className="absolute -inset-1 rounded-full border border-rose-200"></span>}
                </div>
              </button>

              <textarea
                ref={inputRef as any}
                rows={1}
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder={voiceSupported ? "Ask about traffic rules, speed limits..." : "Voice unavailable — type your question"}
                className="min-h-[40px] max-h-[160px] resize-none w-full text-sm outline-none bg-transparent"
              />

              <button
                onClick={() => handleSend(input)}
                disabled={!input.trim() || isTyping}
                className={`p-3 rounded-lg transition-transform ${!input.trim() || isTyping ? 'bg-gray-300 text-white cursor-not-allowed' : 'bg-black text-white hover:scale-95'}`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="w-8" />
          </div>
        </div>
      )}
    </>
  );
}
