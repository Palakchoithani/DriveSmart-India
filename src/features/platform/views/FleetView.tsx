"use client";

import { useEffect, useMemo, useState } from "react";
import { DriverRecord, ThemeMode } from "../types";
import { useDemo } from "../providers/DemoProvider";
import { classNames, filterDrivers, sortDrivers } from "../utils";
import { Search, Trophy, History, ShieldAlert, Award, CheckCircle } from "lucide-react";

type FleetViewProps = {
  theme: ThemeMode;
  rows: DriverRecord[];
  externalQuery?: string;
};

export default function FleetView({ theme, rows, externalQuery = "" }: FleetViewProps) {
  const { demoActive, currentStep } = useDemo();
  const [query, setQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState<"all" | "low" | "moderate" | "high">("all");
  const [sortKey, setSortKey] = useState<"score" | "name" | "violations">("score");
  const [selectedId, setSelectedId] = useState(rows[0]?.id ?? "");
  const [activeTab, setActiveTab] = useState<"overview" | "challans" | "rewards">("overview");

  const isLight = theme === "light";

  const filtered = useMemo(() => {
    const found = filterDrivers(rows, query, riskFilter);
    return sortDrivers(found, sortKey);
  }, [rows, query, riskFilter, sortKey]);

  useEffect(() => {
    if (externalQuery.trim()) {
      setQuery(externalQuery);
    }
  }, [externalQuery]);

  const selectedDriver = filtered.find((row) => row.id === selectedId) ?? filtered[0] ?? null;

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Fleet management dashboard</p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Search, filter, and sort live driver analytics.</h1>
      </div>

      <div className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
        <div className="grid gap-3 md:grid-cols-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search driver, route, vehicle"
            className={classNames("rounded-lg border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
          />
          <select
            value={riskFilter}
            onChange={(event) => setRiskFilter(event.target.value as "all" | "low" | "moderate" | "high")}
            className={classNames("rounded-lg border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
          >
            <option value="all">All risk bands</option>
            <option value="low">Low risk</option>
            <option value="moderate">Moderate risk</option>
            <option value="high">High risk</option>
          </select>
          <select
            value={sortKey}
            onChange={(event) => setSortKey(event.target.value as "score" | "name" | "violations")}
            className={classNames("rounded-lg border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
          >
            <option value="score">Sort by score</option>
            <option value="name">Sort by name</option>
            <option value="violations">Sort by violations</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <div className={classNames("overflow-hidden rounded-xl border", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <table className="w-full text-left text-sm">
            <thead className={classNames(isLight ? "bg-[#F8FAFC] text-[#6B7280]" : "bg-slate-800 text-slate-300")}>
              <tr>
                <th className="px-4 py-3 font-semibold">Driver</th>
                <th className="px-4 py-3 font-semibold">Vehicle</th>
                <th className="px-4 py-3 font-semibold">Route</th>
                <th className="px-4 py-3 font-semibold">Score</th>
                <th className="px-4 py-3 font-semibold">Violations</th>
              </tr>
            </thead>
            <tbody className={classNames("divide-y", isLight ? "divide-[#E5E7EB]" : "divide-slate-700")}>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className={classNames("px-4 py-8 text-center text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>No drivers match current filters.</td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr
                    key={row.id}
                    className={classNames("cursor-pointer transition", selectedDriver?.id === row.id ? isLight ? "bg-[#EFF6FF]" : "bg-slate-800" : isLight ? "hover:bg-[#F8FAFC]" : "hover:bg-slate-800")}
                    onClick={() => setSelectedId(row.id)}
                  >
                    <td className={classNames("px-4 py-3 font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{row.name}</td>
                    <td className={classNames("px-4 py-3", isLight ? "text-[#6B7280]" : "text-slate-300")}>{row.vehicleNo}</td>
                    <td className={classNames("px-4 py-3", isLight ? "text-[#6B7280]" : "text-slate-300")}>{row.route}</td>
                    <td className="px-4 py-3">
                      <span className={classNames("rounded-full px-2.5 py-1 text-xs font-semibold", row.score >= 90 ? "bg-[#ECFDF5] text-[#22C55E]" : row.score >= 75 ? "bg-[#FEF3C7] text-[#D97706]" : "bg-[#FEF2F2] text-[#DC2626]")}>{row.score}</span>
                    </td>
                    <td className={classNames("px-4 py-3", isLight ? "text-[#6B7280]" : "text-slate-300")}>{row.violations}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <aside className={classNames("rounded-xl border p-4 flex flex-col h-full", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            <button onClick={() => setActiveTab("overview")} className={classNames("px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap", activeTab === "overview" ? "bg-blue-600 text-white" : isLight ? "bg-slate-100" : "bg-slate-800")}>Overview</button>
            <button onClick={() => setActiveTab("challans")} className={classNames("px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap", activeTab === "challans" ? "bg-blue-600 text-white" : isLight ? "bg-slate-100" : "bg-slate-800")}>Challan History</button>
            <button onClick={() => setActiveTab("rewards")} className={classNames("px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1", activeTab === "rewards" ? "bg-blue-600 text-white" : isLight ? "bg-slate-100" : "bg-slate-800")}><Award className="w-3 h-3"/> Rewards</button>
          </div>

          <div className="flex-1 overflow-y-auto">
          {selectedDriver ? (
            activeTab === "overview" ? (
              <div className="space-y-4 text-sm">
                {demoActive && currentStep === "RISKY_BEHAVIOR" ? (
                  <div className="rounded-lg border border-red-600 bg-red-50 p-3 text-sm text-red-700">
                    Fleet Alert: This driver has been flagged for risky behavior and requires immediate attention.
                  </div>
                ) : null}
                <div className="text-center pb-4 border-b dark:border-slate-800">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mb-2">
                    <span className={classNames("text-2xl font-bold", selectedDriver.score >= 90 ? "text-emerald-500" : selectedDriver.score >= 75 ? "text-amber-500" : "text-red-500")}>
                      {selectedDriver.score}
                    </span>
                  </div>
                  <p className={classNames("font-bold text-lg", isLight ? "text-slate-900" : "text-white")}>{selectedDriver.name}</p>
                  <p className={classNames("text-xs uppercase tracking-wider font-semibold", isLight ? "text-slate-500" : "text-slate-400")}>Safety Score</p>
                </div>

                <div className={classNames("rounded-lg border p-3 flex justify-between items-center", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
                  <span className={classNames("font-semibold", isLight ? "text-[#6B7280]" : "text-slate-300")}>Vehicle</span>
                  <span className="font-mono">{selectedDriver.vehicleNo}</span>
                </div>
                <div className={classNames("rounded-lg border p-3 flex flex-col gap-1", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
                  <span className={classNames("font-semibold text-xs uppercase", isLight ? "text-[#6B7280]" : "text-slate-400")}>Active Route</span>
                  <span className="font-medium">{selectedDriver.route}</span>
                </div>
                <div className={classNames("rounded-lg border p-3 flex justify-between items-center", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
                  <span className={classNames("font-semibold text-xs", isLight ? "text-[#6B7280]" : "text-slate-300")}>AI Coaching Status</span>
                  {selectedDriver.score < 80 ? (
                    <span className="text-xs font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded">Enrolled</span>
                  ) : (
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded">Not Required</span>
                  )}
                </div>
              </div>
            ) : activeTab === "challans" ? (
              <div className="space-y-3">
                {selectedDriver.violations > 0 ? Array.from({length: selectedDriver.violations}).map((_, i) => (
                  <div key={i} className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-red-100 bg-red-50" : "border-red-900/30 bg-red-950/20")}>
                    <div className="flex justify-between items-start mb-2">
                       <span className="font-bold text-red-700 dark:text-red-400">Overspeeding</span>
                       <span className="text-xs font-semibold px-2 py-0.5 bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300 rounded">Pending</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="flex gap-2 items-center text-xs opacity-80">
                        <History className="w-3 h-3"/> 2 days ago
                      </div>
                      <span className="font-mono font-bold">₹2,000</span>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-8 opacity-50">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
                    <p className="text-sm font-semibold">Zero Challans</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                 <div className="flex items-center gap-3">
                    <Award className="w-10 h-10 text-yellow-500" />
                    <div>
                      <h4 className="font-bold">Insurance Premium Tracker</h4>
                      <p className="text-xs opacity-70">Consistent high scores lead to discounts.</p>
                    </div>
                 </div>
                 
                 <div className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-emerald-100 bg-emerald-50" : "border-emerald-900/30 bg-emerald-950/20")}>
                    <p className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">Current Status</p>
                    <p className="font-bold mt-1 text-emerald-800 dark:text-emerald-300">
                      {selectedDriver.score >= 90 ? "Eligible for 15% discount limit." : "Keep score above 90 for 14 days."}
                    </p>
                 </div>
              </div>
            )
          ) : (
            <div className={classNames("mt-3 rounded-lg border p-3 text-sm h-full flex items-center justify-center", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>Select a driver to inspect profile details.</div>
          )}
          </div>
        </aside>
      </div>
    </section>
  );
}
