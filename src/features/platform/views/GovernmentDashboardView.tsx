"use client";

import { useMemo } from "react";
import { Activity, MapPinned, Radar, Siren } from "lucide-react";
import { ThemeMode } from "../types";
import { classNames } from "../utils";
import { usePersistentState } from "../hooks/usePersistentState";

type GovernmentDashboardViewProps = {
  theme: ThemeMode;
};

const nationalMetrics = [
  { label: "National road safety score", value: 91.4, delta: "+1.8%" },
  { label: "Active AI alerts", value: 28, delta: "6 critical" },
  { label: "Live violation count", value: 48612, delta: "+4.2%" },
  { label: "Emergency incidents", value: 17, delta: "3 dispatched" },
];

const interstateSignals = [
  { corridor: "Mumbai-Pune Expressway", risk: 94, state: "Maharashtra", signal: "Heavy freight + rain" },
  { corridor: "NH-48 Bengaluru belt", risk: 88, state: "Karnataka", signal: "Late-night fatigue" },
  { corridor: "Delhi NCR outer ring", risk: 96, state: "Delhi NCR", signal: "High camera density" },
  { corridor: "Chennai industrial loop", risk: 79, state: "Tamil Nadu", signal: "School-zone overlap" },
];

const liveAlerts = [
  { severity: "critical", title: "Crash probability spike", body: "Risk increased by 18% in the Pune approach corridor due to heavy vehicle congestion and reduced visibility." },
  { severity: "critical", title: "Emergency dispatch active", body: "An SOS event is being coordinated with highway patrol and ambulance routing simulation." },
  { severity: "watch", title: "Violation surge detected", body: "Night-time overspeeding has increased across the Delhi outer ring during the last 24 hours." },
  { severity: "watch", title: "AI prevention warning", body: "Fatigue model recommends a control checkpoint for interstate freight drivers within 90 minutes." },
];

const complianceCards = [
  { label: "Helmet compliance", value: "92%" },
  { label: "Seatbelt compliance", value: "95%" },
  { label: "Speed-band adherence", value: "89%" },
  { label: "Challan recovery", value: "73%" },
];

const quickAnalytics = [
  { label: "Blackspots under watch", value: "84" },
  { label: "Commercial fleets monitored", value: "12,408" },
  { label: "Interstate alerts today", value: "61" },
  { label: "Emergency corridors", value: "19" },
];

export default function GovernmentDashboardView({ theme }: GovernmentDashboardViewProps) {
  const isLight = theme === "light";
  const [timeframe, setTimeframe] = usePersistentState<"24h" | "7d" | "30d">("gov-overview-timeframe", "7d");
  const [region, setRegion] = usePersistentState<"National" | "Maharashtra" | "Karnataka" | "Delhi NCR" | "Tamil Nadu">("gov-overview-region", "National");

  const metrics = useMemo(() => {
    const base = {
      alerts: timeframe === "24h" ? 18 : timeframe === "7d" ? 28 : 41,
      violations: timeframe === "24h" ? 2084 : timeframe === "7d" ? 48612 : 162220,
      incidents: timeframe === "24h" ? 4 : timeframe === "7d" ? 17 : 52,
      score: 91.4,
    };

    const regionMultiplier = region === "National" ? 1 : region === "Delhi NCR" ? 1.14 : region === "Maharashtra" ? 1.1 : region === "Karnataka" ? 0.94 : 0.88;

    return {
      alerts: Math.round(base.alerts * regionMultiplier),
      violations: Math.round(base.violations * regionMultiplier),
      incidents: Math.max(1, Math.round(base.incidents * regionMultiplier)),
      roadScore: (base.score + (region === "National" ? 0 : regionMultiplier * 2 - 1.3)).toFixed(1),
    };
  }, [region, timeframe]);

  const heatmap = useMemo(() => {
    return Array.from({ length: 30 }, (_, index) => {
      const base = [0.15, 0.21, 0.29, 0.36, 0.48, 0.57, 0.69, 0.82, 0.9][index % 9];
      const modifier = region === "National" ? 0 : region === "Delhi NCR" ? 0.12 : region === "Maharashtra" ? 0.08 : region === "Karnataka" ? 0.04 : 0.02;
      return Math.min(0.98, base + modifier);
    });
  }, [region]);

  return (
    <section className="space-y-6 max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] min-h-0">
        <article className={classNames("rounded-[28px] border p-6 shadow-sm", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Mission control homepage</p>
              <h2 className={classNames("text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Overview Dashboard</h2>
              <p className={classNames("max-w-2xl text-sm sm:text-base leading-7", isLight ? "text-slate-600" : "text-slate-300")}>
                National road safety metrics, interstate traffic intelligence, live compliance counters, and emergency intelligence for the country-wide transport command center.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["National", "Maharashtra", "Karnataka", "Delhi NCR", "Tamil Nadu"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setRegion(item)}
                  className={classNames(
                    "rounded-full px-4 py-2 text-sm font-semibold transition",
                    region === item ? "bg-[#071B3B] text-white" : isLight ? "border border-slate-200 bg-white text-slate-600 hover:text-slate-900" : "border border-slate-700 bg-slate-800 text-slate-300"
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
            {nationalMetrics.map((metric) => (
              <div key={metric.label} className={classNames("rounded-2xl border p-4 overflow-hidden min-h-0 flex flex-col justify-between", isLight ? "border-slate-200 bg-slate-50" : "border-slate-700 bg-slate-800")}>
                <p className={classNames("text-xs font-semibold uppercase tracking-[0.18em] truncate", isLight ? "text-slate-500" : "text-slate-400")} title={metric.label}>{metric.label}</p>
                <p className={classNames("mt-3 text-2xl sm:text-3xl font-semibold truncate", isLight ? "text-[#0B1324]" : "text-slate-100")}>{typeof metric.value === "number" && metric.value > 1000 ? metric.value.toLocaleString("en-IN") : metric.value}</p>
                <p className="mt-2 text-sm text-[#0F2B5B] truncate">{metric.delta}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className={classNames("rounded-3xl border p-5 overflow-hidden min-h-0 flex flex-col", isLight ? "border-slate-200 bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Live risk overview</p>
                  <h3 className={classNames("mt-1 text-xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Interstate traffic intelligence</h3>
                </div>
                <Radar className="h-5 w-5 text-[#0F2B5B]" />
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {interstateSignals.map((item) => (
                  <div key={item.corridor} className={classNames("rounded-2xl border p-4 overflow-hidden", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className={classNames("font-semibold truncate", isLight ? "text-[#0B1324]" : "text-slate-100")} title={item.corridor}>{item.corridor}</p>
                        <p className={classNames("text-xs truncate", isLight ? "text-slate-500" : "text-slate-400")} title={`${item.state} · ${item.signal}`}>{item.state} · {item.signal}</p>
                      </div>
                      <span className="ml-2 flex-shrink-0 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-semibold text-[#D97706]">{item.risk}% risk</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-[#DC2626]" style={{ width: `${item.risk}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={classNames("rounded-3xl border p-5 overflow-hidden min-h-0 flex flex-col", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Quick analytics</p>
                  <h3 className={classNames("mt-1 text-xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Emergency incident counters</h3>
                </div>
                <Siren className="h-5 w-5 text-[#DC2626]" />
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {quickAnalytics.map((item) => (
                  <div key={item.label} className={classNames("rounded-2xl border p-4", isLight ? "border-slate-200 bg-slate-50" : "border-slate-700 bg-slate-800")}>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{item.label}</p>
                    <p className={classNames("mt-2 text-2xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Mission summary</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {metrics.alerts} live AI alerts are currently being triaged with {metrics.incidents} emergency incidents under active review.
                </p>
              </div>
            </div>
          </div>
        </article>

        <article className={classNames("rounded-[28px] border p-6 shadow-sm overflow-hidden min-h-0 flex flex-col", isLight ? "border-slate-200 bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Map preview</p>
              <h3 className={classNames("mt-1 text-xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Live national risk lattice</h3>
            </div>
            <MapPinned className="h-5 w-5 text-[#0F2B5B]" />
          </div>
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            {heatmap.map((intensity, index) => (
              <div key={index} className="aspect-square rounded-lg overflow-hidden" style={{ backgroundColor: `rgba(220, 38, 38, ${intensity})` }} />
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {complianceCards.map((card) => (
              <div key={card.label} className={classNames("rounded-2xl border p-4", isLight ? "border-slate-200 bg-slate-50" : "border-slate-700 bg-slate-800")}>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{card.label}</p>
                <p className={classNames("mt-2 text-2xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{card.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-3">
            {liveAlerts.slice(0, 3).map((alert) => (
              <div key={alert.title} className={classNames("rounded-2xl border p-4 overflow-hidden", isLight ? "border-slate-200 bg-slate-50" : "border-slate-700 bg-slate-800")}>
                <div className="flex items-center justify-between gap-3">
                  <p className={classNames("font-semibold truncate", isLight ? "text-[#0B1324]" : "text-slate-100")} title={alert.title}>{alert.title}</p>
                  <span className={classNames("rounded-full px-2.5 py-1 text-[11px] font-semibold flex-shrink-0", alert.severity === "critical" ? "bg-[#FEF2F2] text-[#DC2626]" : "bg-[#FEF3C7] text-[#D97706]")}>{alert.severity}</span>
                </div>
                <p className={classNames("mt-2 text-sm leading-6 truncate", isLight ? "text-slate-600" : "text-slate-300")} title={alert.body}>{alert.body}</p>
              </div>
            ))}
          </div>

          <div className={classNames("mt-5 rounded-2xl border p-4 overflow-hidden", isLight ? "border-slate-200 bg-[#EFF6FF]" : "border-slate-700 bg-slate-800")}>
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#0F2B5B]" />
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Filtered mission mode</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {(["24h", "7d", "30d"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setTimeframe(item)}
                  className={classNames("rounded-full px-3 py-1.5 text-xs font-semibold", timeframe === item ? "bg-[#071B3B] text-white" : isLight ? "bg-white text-slate-600" : "bg-slate-900 text-slate-300")}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 overflow-hidden">
            <p className="text-sm font-semibold text-slate-900">Dashboard status</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {region} view active. {metrics.roadScore} road safety score, {metrics.violations.toLocaleString("en-IN")} violations tracked, and live alerts updating in real time.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
