"use client";

import { useState } from "react";
import { Sparkles, RefreshCcw, ShieldCheck, HelpCircle } from "lucide-react";

export default function DrivingSimulator() {
  const [score, setScore] = useState(78);
  const [trips, setTrips] = useState(342);
  const [harshBrakes, setHarshBrakes] = useState(3);
  const [avgSpeed, setAvgSpeed] = useState(54);
  const [trend, setTrend] = useState(4);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const handleSimulate = (impact: number, actionName: string) => {
    setScore((prev) => {
      const nextScore = Math.max(0, Math.min(100, prev + impact));
      return nextScore;
    });

    if (actionName === "Harsh Braking Detected") {
      setHarshBrakes((prev) => prev + 1);
    } else if (actionName === "Safe Drive Streak (15 min)") {
      setTrips((prev) => prev + 1);
    }

    setLastAction(`${impact > 0 ? "+" : ""}${impact} : ${actionName}`);
    setTimeout(() => setLastAction(null), 2000);
  };

  const handleReset = () => {
    setScore(82);
    setHarshBrakes(2);
    setTrips(342);
    setAvgSpeed(54);
    setTrend(4);
  };

  // Compute bands
  let band: "Excellent" | "Good" | "Average" | "At Risk" = "Average";
  let discount = "0-5%";
  let bandColor = "text-amber-500 bg-amber-50 border-amber-100";
  let gaugeColor = "#f59e0b"; // amber

  if (score >= 85) {
    band = "Excellent";
    discount = "Up to 25%";
    bandColor = "text-mint-600 bg-mint-50 border-mint-100";
    gaugeColor = "#10b981"; // mint
  } else if (score >= 70) {
    band = "Good";
    discount = "10-15%";
    bandColor = "text-brand-blue-600 bg-brand-blue-50 border-brand-blue-100";
    gaugeColor = "#2563eb"; // blue
  } else if (score >= 55) {
    band = "Average";
    discount = "0-5%";
    bandColor = "text-amber-500 bg-amber-50 border-amber-100";
    gaugeColor = "#f59e0b"; // amber
  } else {
    band = "At Risk";
    discount = "None";
    bandColor = "text-danger-600 bg-danger-50 border-danger-100";
    gaugeColor = "#ef4444"; // red
  }

  // Calculate circular stroke dashboard
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <section id="drivescore" className="w-full py-20 px-6 bg-white font-sans border-t border-navy-100/50">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">DRIVESCORE™</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">
            Your Driving Behaviour, Quantified
          </h2>
          <p className="text-sm text-navy-500 font-semibold leading-relaxed">
            A transparent, auditable score used by insurers, fleet managers, and regulatory bodies. Try the live simulator below.
          </p>
        </div>

        {/* Simulator Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive DriveScore Gauge Card */}
          <div className="lg:col-span-4 bg-navy-950 border border-white/5 rounded-3xl p-6 flex flex-col justify-between text-white relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue-500/10 rounded-full blur-3xl"></div>
            
            <div className="space-y-4">
              <p className="text-[10px] text-navy-400 font-bold uppercase tracking-wider">SAMPLE: RAJAN M., DL FLEET</p>
              
              {/* Circular Gauge */}
              <div className="flex flex-col items-center justify-center py-6 relative">
                <svg className="w-44 h-44 transform -rotate-90">
                  <circle
                    cx="88"
                    cy="88"
                    r={radius}
                    fill="transparent"
                    stroke="#1e293b"
                    strokeWidth="10"
                  />
                  <circle
                    cx="88"
                    cy="88"
                    r={radius}
                    fill="transparent"
                    stroke={gaugeColor}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-4xl font-black tracking-tight">{score}</span>
                  <span className="text-[11px] text-navy-400 font-bold">/100</span>
                </div>
              </div>

              {/* Band Capsule */}
              <div className="text-center">
                <span className={`inline-flex px-3.5 py-1 rounded-full text-xs font-bold ${bandColor}`}>
                  {band}
                </span>
                <p className="text-[11px] text-navy-300 font-semibold mt-3">
                  Insurance Discount Eligible: <span className="text-white font-bold">{discount}</span>
                </p>
              </div>
            </div>

            {/* Bottom telemetry stats */}
            <div className="grid grid-cols-2 gap-4 pt-6 mt-6 border-t border-white/5 text-center">
              <div>
                <p className="text-[9px] text-navy-400 font-bold uppercase tracking-wider">Trips Analysed</p>
                <h5 className="text-base font-bold text-white mt-0.5">{trips}</h5>
              </div>
              <div>
                <p className="text-[9px] text-navy-400 font-bold uppercase tracking-wider">Avg Speed</p>
                <h5 className="text-base font-bold text-white mt-0.5">{avgSpeed} km/h</h5>
              </div>
              <div className="pt-2">
                <p className="text-[9px] text-navy-400 font-bold uppercase tracking-wider">Harsh Brakes</p>
                <h5 className="text-base font-bold text-white mt-0.5">{harshBrakes}</h5>
              </div>
              <div className="pt-2">
                <p className="text-[9px] text-navy-400 font-bold uppercase tracking-wider">Score Trend</p>
                <h5 className="text-base font-bold text-mint-500 mt-0.5">+{trend}</h5>
              </div>
            </div>

            {/* Simulated impact notification toast */}
            {lastAction && (
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 text-navy-900 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-brand-blue-200 animate-slide-in shadow-lg">
                <Sparkles className="w-4 h-4 text-brand-blue-600 shrink-0" />
                <span>{lastAction}</span>
              </div>
            )}
          </div>

          {/* Middle Column: Simulator Controls */}
          <div className="lg:col-span-5 bg-slate-50/50 border border-navy-100 rounded-3xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-navy-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-brand-blue-500" /> Simulate a Driving Event
              </h4>
              
              <div className="space-y-2">
                {[
                  { name: "Safe Drive Streak (15 min)", impact: 8, color: "text-mint-600 border-mint-100/50 bg-mint-50/20" },
                  { name: "Harsh Braking Detected", impact: -10, color: "text-danger-600 border-danger-100/50 bg-danger-50/20" },
                  { name: "Speed Limit Exceeded (>20 km/h)", impact: -15, color: "text-danger-600 border-danger-100/50 bg-danger-50/20" },
                  { name: "Safe Lane Change", impact: 5, color: "text-mint-600 border-mint-100/50 bg-mint-50/20" },
                  { name: "Night Driving (Cautious)", impact: 4, color: "text-mint-600 border-mint-100/50 bg-mint-50/20" },
                  { name: "Overloading Detected", impact: -12, color: "text-danger-600 border-danger-100/50 bg-danger-50/20" }
                ].map((act, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSimulate(act.impact, act.name)}
                    className="w-full flex justify-between items-center px-4 py-3 bg-white hover:bg-navy-50/40 border border-navy-100 rounded-xl cursor-pointer transition-all hover:scale-[1.01] text-left"
                  >
                    <span className="text-xs font-bold text-navy-800">{act.name}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded border ${act.color}`}>
                      {act.impact > 0 ? `+${act.impact}` : act.impact}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleReset}
              className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-navy-500 hover:text-navy-900 py-2 border border-navy-200 hover:border-navy-400 bg-white rounded-xl cursor-pointer transition-all"
            >
              <RefreshCcw className="w-3.5 h-3.5" /> Reset to default (82)
            </button>
          </div>

          {/* Right Column: Benefits bands information */}
          <div className="lg:col-span-3 bg-slate-50/50 border border-navy-100 rounded-3xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-navy-400 uppercase tracking-wider">Score Bands & Benefits</h4>
              
              <div className="space-y-3">
                {[
                  { title: "Excellent", condition: "Score ≥ 85", discount: "Up to 25%", desc: "premium off", active: band === "Excellent", color: "border-mint-200 bg-mint-50/20 text-mint-700Dot" },
                  { title: "Good", condition: "Score ≥ 70", discount: "10-15%", desc: "premium off", active: band === "Good", color: "border-brand-blue-200 bg-brand-blue-50/20 text-brand-blue-700Dot" },
                  { title: "Average", condition: "Score ≥ 55", discount: "0-5%", desc: "premium off", active: band === "Average", color: "border-amber-200 bg-amber-50/20 text-amber-700Dot" },
                  { title: "At Risk", condition: "Score ≥ 0", discount: "None", desc: "premium off", active: band === "At Risk", color: "border-danger-200 bg-danger-50/20 text-danger-700Dot" }
                ].map((b, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 border rounded-2xl flex justify-between items-center transition-all ${
                      b.active
                        ? "bg-white border-2 border-navy-900 shadow-md scale-[1.02]"
                        : "border-navy-100/60 opacity-60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${
                          b.title === "Excellent" ? "bg-mint-500" :
                          b.title === "Good" ? "bg-brand-blue-500" :
                          b.title === "Average" ? "bg-amber-500" : "bg-danger-500"
                        }`}></span>
                        <h5 className="text-xs font-extrabold text-navy-900">{b.title}</h5>
                      </div>
                      <p className="text-[10px] text-navy-400 font-semibold mt-0.5">{b.condition}</p>
                    </div>
                    <div className="text-right">
                      <h6 className="text-xs font-bold text-navy-900">{b.discount}</h6>
                      <p className="text-[9px] text-navy-400 font-semibold leading-none">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[9px] text-navy-450 leading-relaxed font-semibold mt-4">
              * Scores are calculated weekly from anonymised trip telemetry. Insurers receive consent-gated API access.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
