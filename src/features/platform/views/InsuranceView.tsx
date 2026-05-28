"use client";

import { useMemo, useState, useEffect } from "react";
import { BrainCircuit, ShieldCheck, TrendingDown, TrendingUp, Loader2 } from "lucide-react";
import { ThemeMode } from "../types";
import { useDemo } from "../providers/DemoProvider";
import { classNames } from "../utils";

type InsuranceViewProps = {
  theme: ThemeMode;
};

export default function InsuranceView({ theme }: InsuranceViewProps) {
  const { demoActive, insuranceRisk, score, currentStep } = useDemo();
  const [activeTab, setActiveTab] = useState<"prediction" | "factors" | "heatmap">("prediction");
  const [timeframe, setTimeframe] = useState<"7d" | "30d" | "90d">("30d");
  const isLight = theme === "light";
  
  const [isAssessmentRunning, setIsAssessmentRunning] = useState(false);
  const [assessmentComplete, setAssessmentComplete] = useState(false);

  const runAssessment = () => {
    setIsAssessmentRunning(true);
    setAssessmentComplete(false);
    setTimeout(() => {
      setIsAssessmentRunning(false);
      setAssessmentComplete(true);
    }, 2500);
  };

  const trend = useMemo(() => {
    if (timeframe === "7d") {
      return { label: "Last 7 days", risk: assessmentComplete ? 12 : 28, discount: assessmentComplete ? "24%" : "14%" };
    }
    if (timeframe === "90d") {
      return { label: "Last 90 days", risk: assessmentComplete ? 10 : 19, discount: assessmentComplete ? "28%" : "24%" };
    }
    return { label: "Last 30 days", risk: assessmentComplete ? 11 : 22, discount: assessmentComplete ? "26%" : "18%" };
  }, [timeframe, assessmentComplete]);

  // If demo is active, override the risk numbers to reflect live demo telemetry
  useEffect(() => {
    if (!demoActive) return;
    // escalate risk during risky behavior and crash
    if (currentStep === "RISKY_BEHAVIOR") {
      setIsAssessmentRunning(false);
      setAssessmentComplete(true);
    }
    if (currentStep === "CRASH_DETECTED") {
      setIsAssessmentRunning(false);
      setAssessmentComplete(true);
    }
  }, [demoActive, currentStep]);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Insurance prediction engine</p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Driver risk scoring, premium prediction, and explainable discounting.</h1>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "prediction", label: "Prediction" },
          { id: "factors", label: "Risk factors" },
          { id: "heatmap", label: "Risk heatmap" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as "prediction" | "factors" | "heatmap")}
            className={classNames(
              "rounded-lg px-3 py-2 text-sm font-semibold",
              activeTab === tab.id
                ? isLight
                  ? "bg-[#EFF6FF] text-[#0F2B5B]"
                  : "bg-slate-200 text-slate-900"
                : isLight
                  ? "border border-[#E5E7EB] bg-white text-[#6B7280]"
                  : "border border-slate-700 bg-slate-800 text-slate-300"
            )}
          >
            {tab.label}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-2">
          <button 
            onClick={runAssessment}
            disabled={isAssessmentRunning}
            className={classNames(
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all",
              isLight ? "bg-[#0F2B5B] text-white hover:bg-[#0B1324]" : "bg-blue-600 text-white hover:bg-blue-500",
              isAssessmentRunning && "opacity-75 cursor-not-allowed"
            )}
          >
            {isAssessmentRunning ? <Loader2 className="h-4 w-4 animate-spin" /> : <BrainCircuit className="h-4 w-4" />}
            {isAssessmentRunning ? "Evaluating Risk..." : "Run Fresh Assessment"}
          </button>
          
          <select
            value={timeframe}
            onChange={(event) => setTimeframe(event.target.value as "7d" | "30d" | "90d")}
            className={classNames("rounded-lg border px-3 py-2 text-sm", isLight ? "border-[#E5E7EB] bg-white text-[#0B1324]" : "border-slate-700 bg-slate-900 text-slate-100")}
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Premium category</p>
          <p className={classNames("mt-2 text-2xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Preferred</p>
          <p className="mt-2 text-sm text-[#22C55E]">Eligible for up to {trend.discount} safe-driver discount</p>
        </article>
        <article className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Risk probability</p>
          <p className={classNames("mt-2 text-2xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{trend.risk}%</p>
          <p className="mt-2 text-sm text-[#D97706]">Driving behavior adjustments recommended</p>
        </article>
        <article className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Model confidence</p>
          <p className={classNames("mt-2 text-2xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>94.1%</p>
          <p className="mt-2 text-sm text-[#22C55E]">High confidence with continuous telemetry</p>
        </article>
        <article className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Explainable AI report</p>
          <p className={classNames("mt-2 text-2xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>7 factors</p>
          <p className="mt-2 text-sm text-[#0F2B5B]">Risk is driven by overspeeding, fatigue, night driving, and weather exposure.</p>
        </article>
      </div>

      {activeTab === "prediction" ? (
        <article className={classNames("rounded-xl border p-5", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Prediction summary · {trend.label}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className={classNames("rounded-lg border p-3", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
              <TrendingDown className="mb-2 h-4 w-4 text-[#22C55E]" />
              Renewals likely in preferred band if overspeeding stays below 22%.
            </div>
            <div className={classNames("rounded-lg border p-3", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
              <ShieldCheck className="mb-2 h-4 w-4 text-[#22C55E]" />
              Safe-driving score contributes strongest to discount uplift.
            </div>
            <div className={classNames("rounded-lg border p-3", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
              <BrainCircuit className="mb-2 h-4 w-4 text-[#0F2B5B]" />
              Explainability cards available for underwriter review.
            </div>
          </div>
          <div className={classNames("mt-4 rounded-lg border p-4", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
            <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Explainable underwriting notes</p>
            <div className="mt-3 grid gap-2 md:grid-cols-2">
              <div className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-white text-[#6B7280]" : "border-slate-700 bg-slate-900 text-slate-300")}>
                Harsh braking and night travel elevate risk on intercity freight corridors.
              </div>
              <div className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-white text-[#6B7280]" : "border-slate-700 bg-slate-900 text-slate-300")}>
                Safe driving streaks and lower camera violations improve premium eligibility.
              </div>
            </div>
          </div>
        </article>
      ) : null}

      {activeTab === "factors" ? (
        <article className={classNames("rounded-xl border p-5", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Behavioral impact factors</p>
          <div className="mt-4 space-y-3">
            {[
              { label: "Harsh braking", value: 18, tone: "safe" },
              { label: "Overspeeding", value: 26, tone: "watch" },
              { label: "Phone distraction", value: 11, tone: "safe" },
              { label: "Night driving risk", value: 34, tone: "watch" },
            ].map((item) => (
              <div key={item.label} className={classNames("rounded-lg border p-3", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
                <div className="flex items-center justify-between text-sm">
                  <span className={isLight ? "text-[#0B1324]" : "text-slate-100"}>{item.label}</span>
                  <span className={item.tone === "safe" ? "text-[#22C55E]" : "text-[#D97706]"}>{item.value}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-[#E5E7EB]"><div className={classNames("h-2 rounded-full", item.tone === "safe" ? "bg-[#22C55E]" : "bg-[#D97706]")} style={{ width: `${item.value}%` }} /></div>
              </div>
            ))}
          </div>
        </article>
      ) : null}

      {activeTab === "heatmap" ? (
        <article className={classNames("rounded-xl border p-5", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex items-center justify-between">
            <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Risk concentration heatmap</p>
            <TrendingUp className="h-4 w-4 text-[#D97706]" />
          </div>
          <div className="mt-4 grid grid-cols-8 gap-2">
            {Array.from({ length: 40 }).map((_, index) => {
              const intensity = [0.12, 0.2, 0.25, 0.35, 0.45, 0.55][index % 6];
              return <div key={index} className="aspect-square rounded-md border border-[#E5E7EB]" style={{ backgroundColor: `rgba(217, 119, 6, ${intensity})` }} />;
            })}
          </div>
          <p className={classNames("mt-3 text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Higher density indicates lanes and time windows where behavior correction yields maximum premium benefit.</p>
        </article>
      ) : null}
    </section>
  );
}
