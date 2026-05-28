"use client";

import { CheckCircle2, ArrowRight, ShieldAlert, Award, Compass } from "lucide-react";

interface HeroProps {
  onOpenDemo: () => void;
  onScrollToScore: () => void;
}

export default function Hero({ onOpenDemo, onScrollToScore }: HeroProps) {
  return (
    <section id="hero" className="w-full bg-slate-50/50 py-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Copywriting */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-50 border border-brand-blue-100 text-brand-blue-700 text-xs font-semibold rounded-full">
            <span className="w-1.5 h-1.5 bg-brand-blue-500 rounded-full animate-pulse"></span>
            Govt. Hackathon Prototype v2.1.0 — Active
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy-900 leading-tight tracking-tight">
            National Mobility Intelligence & <span className="text-brand-blue-600">Prevention Platform</span>
          </h1>
          
          <p className="text-lg text-navy-600 leading-relaxed max-w-2xl">
            A deployable infrastructure platform designed to prevent violations and accidents BEFORE they happen. Unifying driver interfaces, fleet management, insurance risk algorithms, and government traffic dashboards into a single ecosystem.
          </p>

          <div className="space-y-4">
            {[
              "AI Preventive Coaching: Corrects driver behavior proactively",
              "Crash Detection & SOS: Automated telemetry and dispatch",
              "Blackspot AI: High-risk zone intelligence for public safety"
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-mint-500 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-navy-700 leading-tight">{text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={onOpenDemo}
              className="flex items-center justify-center gap-2 py-4 px-8 bg-brand-blue-600 hover:bg-brand-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-brand-blue-500/10 hover:shadow-brand-blue-500/20 cursor-pointer transition-all hover:-translate-y-0.5"
            >
              Access Command Center
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onScrollToScore}
              className="flex items-center justify-center gap-2 py-4 px-8 bg-white border border-navy-200 hover:border-navy-400 text-navy-700 font-bold rounded-2xl cursor-pointer transition-all hover:bg-navy-50"
            >
              View System Architecture
            </button>
          </div>
        </div>

        {/* Right Column: Fleet Dashboard Mockup */}
        <div className="lg:col-span-5 relative">
          
          {/* Floating saving badge */}
          <div className="absolute -top-6 -left-6 z-20 bg-white/95 border border-navy-100/60 p-4.5 rounded-2xl shadow-xl flex items-center gap-3 animate-float">
            <div className="w-10 h-10 rounded-xl bg-mint-50 flex items-center justify-center text-mint-600">
              <Award className="w-5.5 h-5.5 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-navy-400 tracking-wider">Insurance Saving</p>
              <h4 className="text-lg font-bold text-mint-600 leading-tight">₹4,200</h4>
              <p className="text-[9px] text-navy-500 leading-none">per vehicle / year avg.</p>
            </div>
          </div>

          {/* Main Mockup Card */}
          <div className="w-full bg-white border border-navy-100 rounded-3xl shadow-xl overflow-hidden font-sans">
            {/* Browser top-bar */}
            <div className="px-6 py-3 border-b border-navy-50 bg-navy-50/50 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-danger-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-mint-500"></span>
              </div>
              <span className="text-[10px] text-navy-400 font-semibold bg-white border border-navy-100 rounded-full px-4 py-0.5 select-none">
                app.drivesmart.in/dashboard
              </span>
              <div className="w-4"></div>
            </div>

            {/* Mockup content */}
            <div className="p-6 space-y-6">
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs text-navy-400 font-semibold">Good morning, Rajan</p>
                  <h4 className="text-lg font-bold text-navy-900 tracking-tight">Your Fleet Overview</h4>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold text-mint-600 bg-mint-50 border border-mint-100 rounded-full">
                  <span className="w-1.5 h-1.5 bg-mint-500 rounded-full animate-pulse"></span>
                  All Systems Active
                </span>
              </div>

              {/* Stat Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 border border-navy-50 bg-slate-50/30 rounded-2xl">
                  <p className="text-[10px] text-navy-400 font-bold uppercase tracking-wider">Active Vehicles</p>
                  <h5 className="text-xl font-bold text-navy-950 mt-1">84</h5>
                  <span className="text-[9px] text-brand-blue-500 font-semibold mt-0.5 block">+3 this week</span>
                </div>
                <div className="p-3 border border-brand-blue-100 bg-brand-blue-50/20 rounded-2xl">
                  <p className="text-[10px] text-navy-400 font-bold uppercase tracking-wider">Avg DriveScore</p>
                  <h5 className="text-xl font-bold text-mint-500 mt-1">81</h5>
                  <span className="text-[9px] text-mint-600 font-semibold mt-0.5 block">+2.4 this week</span>
                </div>
                <div className="p-3 border border-navy-50 bg-slate-50/30 rounded-2xl">
                  <p className="text-[10px] text-navy-400 font-bold uppercase tracking-wider">Alerts Today</p>
                  <h5 className="text-xl font-bold text-danger-500 mt-1">7</h5>
                  <span className="text-[9px] text-mint-500 font-semibold mt-0.5 block">-2 this week</span>
                </div>
              </div>

              {/* Drivers List */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-navy-400">
                  <span>Top Drivers</span>
                  <button className="text-[10px] text-brand-blue-600 hover:underline">View all →</button>
                </div>
                <div className="divide-y divide-navy-50">
                  {[
                    { name: "Suresh Kumar", route: "MH ➔ KA", score: 94, color: "text-mint-500 bg-mint-50/50" },
                    { name: "Priya Mehta", route: "DL ➔ RJ", score: 87, color: "text-mint-500 bg-mint-50/50" },
                    { name: "Anil Sharma", route: "KA ➔ MH", score: 71, color: "text-brand-blue-600 bg-brand-blue-50/50" }
                  ].map((driver, index) => (
                    <div key={index} className="flex justify-between items-center py-2.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-navy-50 border border-navy-100 flex items-center justify-center font-bold text-xs text-navy-600">
                          {driver.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-navy-800 leading-snug">{driver.name}</p>
                          <p className="text-[9px] text-navy-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <Compass className="w-2.5 h-2.5 shrink-0 text-navy-400" /> {driver.route}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${driver.color}`}>
                        {driver.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
