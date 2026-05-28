"use client";

import { useMemo } from "react";
import { TrendingUp, MapPin, Activity, Radar } from "lucide-react";
import { ThemeMode } from "../types";
import { classNames } from "../utils";

type Props = { theme: ThemeMode };

const overviewCards = [
  { label: "Predicted incidents (7d)", value: "412" },
  { label: "High-risk corridors", value: "18" },
  { label: "Priority hotspots", value: "84" },
  { label: "Prevention actions queued", value: "42" },
];

export default function GovernmentPreventionAnalyticsView({ theme }: Props) {
  const isLight = theme === "light";

  const mapTiles = useMemo(() => Array.from({ length: 24 }).map((_, i) => i), []);

  return (
    <section className="space-y-6 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-0">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-slate-500" : "text-slate-400")}>Prevention analytics</p>
        <h1 className={classNames("text-2xl sm:text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>AI Prevention — Forecast & Insights</h1>
        <p className={classNames("max-w-2xl text-sm text-slate-500", isLight ? "text-slate-600" : "text-slate-400")}>
          Operational analytics that recommend targeted interventions, prioritized hotspots, and forecasted incident volumes for the next week.
        </p>
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
        {overviewCards.map((c) => (
          <div key={c.label} className={classNames("rounded-2xl border p-4 flex flex-col justify-between", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
            <p className="text-xs font-semibold text-slate-500 truncate">{c.label}</p>
            <div className="mt-3 flex items-end justify-between gap-3">
              <p className={classNames("text-2xl font-semibold truncate", isLight ? "text-[#0B1324]" : "text-slate-100")}>
                {c.value}
              </p>
              <TrendingUp className="w-6 h-6 text-emerald-500" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-[1.4fr_0.6fr]">
        <div className={classNames("rounded-3xl border p-4", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">Live heatmap</p>
              <h3 className={classNames("text-lg font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Operational risk lattice</h3>
            </div>
            <MapPin className="w-5 h-5 text-[#0F2B5B]" />
          </div>

          <div className="mt-4 grid grid-cols-6 gap-2 rounded-xl overflow-hidden p-3 bg-slate-50 border border-slate-100">
            {mapTiles.map((t) => (
              <div key={t} className="aspect-square rounded-md bg-gradient-to-b from-red-50 to-red-200" />
            ))}
          </div>
        </div>

        <aside className={classNames("rounded-3xl border p-4 space-y-4", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Prevention actions</p>
            <Activity className="w-5 h-5 text-[#0F2B5B]" />
          </div>

          <div className="space-y-3">
            <div className="rounded-xl p-3 bg-slate-50 border border-slate-100">
              <p className="text-sm font-semibold">Deploy mobile interceptors</p>
              <p className="text-xs text-slate-500 mt-1">Recommended at 6 high-risk checkpoints across NH-48</p>
            </div>
            <div className="rounded-xl p-3 bg-slate-50 border border-slate-100">
              <p className="text-sm font-semibold">Schedule targeted awareness</p>
              <p className="text-xs text-slate-500 mt-1">Local campaigns in identified hotspots over next 72 hours</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
