"use client";

import { useState } from "react";
import { BadgeCheck, MapPinned, TriangleAlert } from "lucide-react";
import { StateRule, ThemeMode } from "../types";
import { classNames } from "../utils";

type ComplianceViewProps = {
  theme: ThemeMode;
  rules: StateRule[];
};

export default function ComplianceView({ theme, rules }: ComplianceViewProps) {
  const [selected, setSelected] = useState<StateRule>(rules[0]);
  const isLight = theme === "light";

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>State-wise traffic intelligence</p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Dynamic state law overlays with preventive alerts.</h1>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <aside className="space-y-3">
          {rules.map((rule) => (
            <button
              key={rule.id}
              onClick={() => setSelected(rule)}
              className={classNames(
                "w-full rounded-xl border p-4 text-left transition",
                selected.id === rule.id
                  ? isLight
                    ? "border-[#0F2B5B] bg-[#EFF6FF]"
                    : "border-slate-600 bg-slate-700"
                  : isLight
                    ? "border-[#E5E7EB] bg-white hover:bg-[#F8FAFC]"
                    : "border-slate-700 bg-slate-900 hover:bg-slate-800"
              )}
            >
              <div className="flex items-center justify-between">
                <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{rule.state}</p>
                <span className={classNames("rounded-full px-2 py-0.5 text-[11px] font-semibold", rule.severity === "critical" ? "bg-[#FEF2F2] text-[#DC2626]" : rule.severity === "watch" ? "bg-[#FEF3C7] text-[#D97706]" : "bg-[#ECFDF5] text-[#22C55E]")}>{rule.severity}</span>
              </div>
              <p className={classNames("mt-2 text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>{rule.note}</p>
            </button>
          ))}
        </aside>

        <article className={classNames("rounded-xl border p-5", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className={classNames("text-xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>
              Welcome to {selected.state}
            </h2>
            <span className={classNames("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold", isLight ? "bg-[#EFF6FF] text-[#0F2B5B]" : "bg-slate-700 text-slate-100")}>
              <MapPinned className="h-3.5 w-3.5" /> Border update live
            </span>
          </div>

          <div className={classNames("mt-4 rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#EFF6FF] text-[#0F2B5B]" : "border-slate-700 bg-slate-800 text-slate-100")}>
            <BadgeCheck className="mr-1 inline h-4 w-4 text-[#22C55E]" />
            {selected.note}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className={classNames("rounded-lg border p-3", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
              <p className={classNames("text-xs font-semibold uppercase tracking-[0.24em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Speed band</p>
              <p className={classNames("mt-2 text-sm", isLight ? "text-[#0B1324]" : "text-slate-100")}>{selected.speedBand}</p>
            </div>
            <div className={classNames("rounded-lg border p-3", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
              <p className={classNames("text-xs font-semibold uppercase tracking-[0.24em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Permit rule</p>
              <p className={classNames("mt-2 text-sm", isLight ? "text-[#0B1324]" : "text-slate-100")}>{selected.permitRule}</p>
            </div>
            <div className={classNames("rounded-lg border p-3 sm:col-span-2", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
              <p className={classNames("text-xs font-semibold uppercase tracking-[0.24em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Pollution and enforcement</p>
              <p className={classNames("mt-2 text-sm", isLight ? "text-[#0B1324]" : "text-slate-100")}>{selected.pollutionRule}</p>
            </div>
          </div>

          <div className={classNames("mt-4 rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-white text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
            <TriangleAlert className="mr-1 inline h-4 w-4 text-[#D97706]" />
            System will issue preventive warning before crossing into speed-camera or permit audit sections.
          </div>
        </article>
      </div>
    </section>
  );
}
