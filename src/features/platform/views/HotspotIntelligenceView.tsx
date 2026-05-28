"use client";

import { useMemo } from "react";
import { CloudRainWind, MapPin, MoveRight, Radar, ScanSearch, SunMedium, TrendingUp } from "lucide-react";
import { ThemeMode } from "../types";
import { classNames } from "../utils";
import { usePersistentState } from "../hooks/usePersistentState";

type HotspotIntelligenceViewProps = {
  theme: ThemeMode;
};

const corridors = [
  { name: "NH-48, Bengaluru Outer Ring", state: "Karnataka", density: 92, weather: "Rain", timeRisk: "Night" },
  { name: "Eastern Freeway, Mumbai", state: "Maharashtra", density: 88, weather: "Clear", timeRisk: "Evening" },
  { name: "Delhi Outer Ring", state: "Delhi NCR", density: 95, weather: "Smog", timeRisk: "Late night" },
  { name: "GST Road, Chennai", state: "Tamil Nadu", density: 77, weather: "Wet", timeRisk: "School dismissal" },
  { name: "Pune-Mumbai Corridor", state: "Maharashtra", density: 84, weather: "Storm", timeRisk: "Peak freight" },
];

const timeline = ["Now", "+3h", "+6h", "+12h"] as const;

export default function HotspotIntelligenceView({ theme }: HotspotIntelligenceViewProps) {
  const isLight = theme === "light";
  const [stateFilter, setStateFilter] = usePersistentState<"National" | "Maharashtra" | "Karnataka" | "Delhi NCR" | "Tamil Nadu">("gov-hotspot-state", "National");
  const [timelineFilter, setTimelineFilter] = usePersistentState<(typeof timeline)[number]>("gov-hotspot-timeline", "Now");

  const filtered = useMemo(() => {
    if (stateFilter === "National") {
      return corridors;
    }

    return corridors.filter((item) => item.state === stateFilter);
  }, [stateFilter]);

  const predictiveRisk = useMemo(() => {
    const base = timelineFilter === "Now" ? 0 : timelineFilter === "+3h" ? 4 : timelineFilter === "+6h" ? 8 : 13;
    return filtered.map((item) => ({ ...item, density: Math.min(99, item.density + base) }));
  }, [filtered, timelineFilter]);

  return (
    <section className="space-y-6">
      <div className={classNames("rounded-[28px] border p-6", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">Hotspot intelligence</p>
            <h2 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Accident Hotspot Intelligence</h2>
            <p className={classNames("max-w-3xl text-sm leading-7", isLight ? "text-slate-600" : "text-slate-300")}>
              Interactive India corridor risk map, predictive overlays, weather-linked blackspots, and time-window analysis for dangerous road segments.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["National", "Maharashtra", "Karnataka", "Delhi NCR", "Tamil Nadu"] as const).map((state) => (
              <button
                key={state}
                onClick={() => setStateFilter(state)}
                className={classNames("rounded-full px-4 py-2 text-sm font-semibold transition", stateFilter === state ? "bg-[#071B3B] text-white" : isLight ? "border border-slate-200 bg-slate-50 text-slate-600" : "border border-slate-700 bg-slate-800 text-slate-300")}
              >
                {state}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {timeline.map((slot) => (
            <button
              key={slot}
              onClick={() => setTimelineFilter(slot)}
              className={classNames("rounded-full px-3 py-1.5 text-xs font-semibold", timelineFilter === slot ? "bg-[#0F2B5B] text-white" : isLight ? "bg-slate-100 text-slate-600" : "bg-slate-800 text-slate-300")}
            >
              {slot}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className={classNames("rounded-3xl border p-5", isLight ? "border-slate-200 bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-500">Live India heatmap</p>
                <h3 className={classNames("mt-1 text-xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Predictive risk layers</h3>
              </div>
              <Radar className="h-5 w-5 text-[#0F2B5B]" />
            </div>

            <div className="mt-4 grid grid-cols-6 gap-2 rounded-3xl border border-slate-200 bg-white p-4">
              {Array.from({ length: 30 }).map((_, index) => {
                const intensity = [0.1, 0.18, 0.25, 0.34, 0.46, 0.56, 0.67, 0.8, 0.92][index % 9];
                const boosted = Math.min(0.98, intensity + (timelineFilter === "Now" ? 0 : timelineFilter === "+6h" ? 0.1 : 0.04));
                return <div key={index} className="aspect-square rounded-lg" style={{ backgroundColor: `rgba(220, 38, 38, ${boosted})` }} />;
              })}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className={classNames("rounded-2xl border p-4", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
                <div className="flex items-center gap-2">
                  <CloudRainWind className="h-4 w-4 text-[#0F2B5B]" />
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Weather overlay</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Weather-risk zones are fused into corridor scoring to show how rain or visibility changes affect crash probability.</p>
              </div>
              <div className={classNames("rounded-2xl border p-4", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
                <div className="flex items-center gap-2">
                  <SunMedium className="h-4 w-4 text-[#D97706]" />
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Night danger layer</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Night travel patterns amplify risk on freight corridors and blackspots with reduced enforcement visibility.</p>
              </div>
            </div>
          </div>

          <div className={classNames("rounded-3xl border p-5", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-500">Predictive corridor list</p>
                <h3 className={classNames("mt-1 text-xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Hover analytics and route safety scoring</h3>
              </div>
              <ScanSearch className="h-5 w-5 text-[#0F2B5B]" />
            </div>

            <div className="mt-4 space-y-3">
              {predictiveRisk.map((item) => (
                <div key={item.name} className={classNames("rounded-2xl border p-4 transition hover:-translate-y-0.5", isLight ? "border-slate-200 bg-slate-50" : "border-slate-700 bg-slate-800")}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={classNames("font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{item.name}</p>
                      <p className={classNames("text-xs", isLight ? "text-slate-500" : "text-slate-400")}>{item.state} · {item.weather} · {item.timeRisk}</p>
                    </div>
                    <span className="rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-semibold text-[#D97706]">{item.density}%</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-slate-200">
                    <div className="h-2 rounded-full bg-[#DC2626]" style={{ width: `${item.density}%` }} />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Corridor risk layer</span>
                    <span className="inline-flex items-center gap-1"><MoveRight className="h-3.5 w-3.5" /> Route safety score updated</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={classNames("mt-4 rounded-2xl border p-4", isLight ? "border-slate-200 bg-[#EFF6FF]" : "border-slate-700 bg-slate-800")}>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#0F2B5B]" />
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Predictive insight</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Risk probability increased by 18% in this corridor due to nighttime heavy vehicle congestion and weather-linked visibility loss.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
