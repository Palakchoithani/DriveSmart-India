"use client";

import { KeyboardEvent, useState } from "react";
import { Mic, SendHorizontal, Waves } from "lucide-react";
import { AssistantMessage, ThemeMode } from "../types";
import { classNames } from "../utils";

type AssistantViewProps = {
  theme: ThemeMode;
  messages: AssistantMessage[];
  onSend: (text: string) => Promise<void> | void;
};

const quickPrompts = [
  "Show a safer route from Mumbai to Goa",
  "Explain Delhi NCR speed rules right now",
  "How does night driving affect premium risk?",
];

export default function AssistantView({ theme, messages, onSend }: AssistantViewProps) {
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const isLight = theme === "light";

  const submit = async (value: string) => {
    if (!value.trim()) {
      return;
    }

    setSending(true);
    await onSend(value.trim());
    setSending(false);
    setInput("");
  };

  const onEnter = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      void submit(input);
    }
  };

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>AI driving assistant</p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Conversational route, risk, and law guidance.</h1>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <article className={classNames("rounded-xl border p-5", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex items-center justify-between">
            <div>
              <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Chat assistant</p>
              <p className={classNames("text-xs", isLight ? "text-[#6B7280]" : "text-slate-400")}>Multilingual-ready preventive guidance</p>
            </div>
            <span className={classNames("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold", isLight ? "bg-[#EFF6FF] text-[#0F2B5B]" : "bg-slate-700 text-slate-100")}>
              <Waves className="h-3.5 w-3.5" /> Voice enabled
            </span>
          </div>

          <div className={classNames("mt-4 h-95 overflow-y-auto rounded-xl border p-3", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
            <div className="space-y-3">
              {messages.map((message) => (
                <div key={message.id} className={classNames("max-w-[86%] rounded-xl border px-3 py-2.5 text-sm leading-6", message.role === "user" ? isLight ? "ml-auto border-[#DBEAFE] bg-[#EFF6FF] text-[#0B1324]" : "ml-auto border-slate-500 bg-slate-700 text-slate-100" : isLight ? "border-[#E5E7EB] bg-white text-[#374151]" : "border-slate-600 bg-slate-900 text-slate-100")}>
                  {message.content}
                  <p className={classNames("mt-1 text-[11px]", isLight ? "text-[#9CA3AF]" : "text-slate-500")}>{message.createdAt}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => void submit(prompt)}
                className={classNames("rounded-full border px-3 py-2 text-xs font-semibold", isLight ? "border-[#D1D5DB] bg-white text-[#0B1324]" : "border-slate-600 bg-slate-800 text-slate-100")}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onEnter}
              placeholder="Ask about route safety, state rules, insurance impact"
              className={classNames("min-w-0 flex-1 rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")}
            />
            <button
              onClick={() => void submit(input)}
              disabled={sending}
              className={classNames("inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-semibold text-white", isLight ? "bg-[#071B3B] hover:bg-[#0F2B5B]" : "bg-slate-100 text-slate-900 hover:bg-white")}
            >
              {sending ? "Sending..." : "Send"} <SendHorizontal className="h-4 w-4" />
            </button>
          </div>
        </article>

        <article className={classNames("rounded-xl border p-5", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex items-center justify-between">
            <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Voice and guidance panel</p>
            <Mic className="h-4 w-4 text-[#0F2B5B]" />
          </div>
          <div className={classNames("mt-4 rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
            <div className="flex items-end justify-center gap-1.5 py-2">
              {[16, 24, 36, 28, 42, 30, 18, 32, 48, 22].map((height, index) => (
                <span key={index} className="w-1.5 rounded-full bg-[#0F2B5B]" style={{ height }} />
              ))}
            </div>
            <p className={classNames("mt-3 text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>
              Voice mode supports guided warning playback for Indian route context and compliance prompts.
            </p>
          </div>

          <div className="mt-4 space-y-3">
            {[
              "Safer route selected around high-challan camera zone.",
              "Fatigue break reminder scheduled after 2h 20m drive time.",
              "Insurance risk profile recalculated post route update.",
            ].map((item) => (
              <div key={item} className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
                {item}
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
