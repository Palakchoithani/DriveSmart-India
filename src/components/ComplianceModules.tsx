"use client";

import { Map, AlertOctagon, FileText, Gauge, Route, WifiOff } from "lucide-react";

export default function ComplianceModules() {
  const modules = [
    {
      category: "COMPLIANCE",
      categoryColor: "text-amber-700 bg-amber-50 border-amber-100",
      title: "State-wise Law Alerts",
      description: "Cross from Maharashtra to Karnataka? Instant alerts on changed speed limits, permit rules, documentation requirements, and fine structures.",
      icon: <Map className="w-5 h-5 text-brand-blue-600" />
    },
    {
      category: "RISK",
      categoryColor: "text-amber-700 bg-amber-50 border-amber-100",
      title: "Real-time Challan Risk",
      description: "AI-predicted challan risk based on your current location, vehicle type, route history, and live enforcement zones.",
      icon: <AlertOctagon className="w-5 h-5 text-brand-blue-600" />
    },
    {
      category: "DOCUMENTS",
      categoryColor: "text-amber-700 bg-amber-50 border-amber-100",
      title: "Document Tracker",
      description: "RC, PUC, Insurance, Fitness Certificate — all expiry dates tracked and notified 30 days in advance across your entire fleet.",
      icon: <FileText className="w-5 h-5 text-brand-blue-600" />
    },
    {
      category: "SCORING",
      categoryColor: "text-amber-700 bg-amber-50 border-amber-100",
      title: "AI DriveScore Engine",
      description: "Proprietary score (0-100) calculated from acceleration, braking, cornering, speed compliance, and time-of-day risk — updated after every trip.",
      icon: <Gauge className="w-5 h-5 text-brand-blue-600" />
    },
    {
      category: "INTELLIGENCE",
      categoryColor: "text-amber-700 bg-amber-50 border-amber-100",
      title: "Route Risk Analysis",
      description: "Pre-trip risk assessment for any NH/SH route — showing accident blackspots, enforcement zones, and seasonal hazard data.",
      icon: <Route className="w-5 h-5 text-brand-blue-600" />
    },
    {
      category: "RELIABILITY",
      categoryColor: "text-amber-700 bg-amber-50 border-amber-100",
      title: "Offline Navigation",
      description: "Full compliance database works offline. Syncs on reconnection. Designed for highway dead zones across remote Indian corridors.",
      icon: <WifiOff className="w-5 h-5 text-brand-blue-600" />
    }
  ];

  return (
    <section className="w-full py-20 px-6 bg-slate-50/50 font-sans border-t border-navy-100/50">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">Platform Features</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">
            Everything You Need to Stay Compliant
          </h2>
          <p className="text-sm text-navy-500 font-semibold">
            Six modules working together — built for India's complex, multi-state road ecosystem.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((m, index) => (
            <div 
              key={index}
              className="p-8 bg-white border border-navy-100/60 rounded-3xl space-y-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-blue-50/50 border border-brand-blue-100/40 flex items-center justify-center">
                  {m.icon}
                </div>
                <span className={`px-2.5 py-0.5 text-[9px] font-extrabold tracking-wider rounded-md border ${m.categoryColor}`}>
                  {m.category}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-navy-900 leading-tight">
                  {m.title}
                </h3>
                <p className="text-xs text-navy-500 leading-relaxed font-medium">
                  {m.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
