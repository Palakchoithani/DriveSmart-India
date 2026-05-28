"use client";

import { Check, ShieldAlert, Award, Compass, Heart } from "lucide-react";

interface PricingProps {
  onOpenDemo: () => void;
}

export default function PricingSection({ onOpenDemo }: PricingProps) {
  return (
    <section id="pricing" className="w-full py-20 px-6 bg-slate-50/50 font-sans border-t border-navy-100/50">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-sm text-navy-500 font-semibold leading-relaxed">
            No hidden charges. Cancel anytime. Built for every scale.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Card 1: Individual */}
          <div className="bg-white border border-navy-100 rounded-3xl p-8 flex flex-col justify-between transition-all hover:shadow-lg relative">
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-navy-100 flex items-center justify-center text-navy-600">
                    <Heart className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-navy-900 mt-4">Individual</h4>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-black text-navy-900">₹0</span>
                <span className="text-xs font-bold text-navy-400 block">Free forever</span>
              </div>
              <p className="text-xs text-navy-500 font-semibold leading-relaxed">
                For personal vehicle owners and daily commuters.
              </p>
              <div className="space-y-3.5 pt-2 border-t border-navy-50">
                {[
                  "Basic DriveScore (monthly)",
                  "Speed limit alerts",
                  "Monthly safety report",
                  "1 vehicle"
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-navy-700 font-semibold">
                    <Check className="w-4 h-4 text-mint-500 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={onOpenDemo}
              className="w-full mt-8 py-3 bg-slate-50 border border-navy-200 hover:bg-navy-50 text-navy-700 text-xs font-bold rounded-xl cursor-pointer transition-colors"
            >
              Download Free
            </button>
          </div>

          {/* Card 2: Premium (Most Popular) */}
          <div className="bg-white border-2 border-brand-blue-500 rounded-3xl p-8 flex flex-col justify-between shadow-xl relative scale-[1.03] md:-translate-y-2">
            <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-amber-500 border border-amber-600 text-white text-[9px] font-black uppercase tracking-wider rounded-full">
              Most Popular
            </span>
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand-blue-50 border border-brand-blue-100 flex items-center justify-center text-brand-blue-600">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-navy-900 mt-4">Premium</h4>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-black text-navy-900">₹99</span>
                <span className="text-xs font-bold text-navy-450 block">per month</span>
              </div>
              <p className="text-xs text-navy-500 font-semibold leading-relaxed">
                Full compliance intelligence for serious drivers.
              </p>
              <div className="space-y-3.5 pt-2 border-t border-navy-50">
                {[
                  "Real-time AI DriveScore",
                  "Interstate compliance alerts",
                  "Insurance discount eligibility",
                  "Offline navigation support",
                  "Document expiry reminders",
                  "Priority customer support"
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-navy-700 font-bold">
                    <Check className="w-4 h-4 text-mint-500 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={onOpenDemo}
              className="w-full mt-8 py-3.5 bg-navy-900 hover:bg-navy-850 text-white text-xs font-bold rounded-xl cursor-pointer shadow-md transition-colors"
            >
              Start 30-Day Free Trial
            </button>
          </div>

          {/* Card 3: Fleet / Enterprise */}
          <div className="bg-white border border-navy-100 rounded-3xl p-8 flex flex-col justify-between transition-all hover:shadow-lg relative">
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-navy-100 flex items-center justify-center text-navy-600">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-navy-900 mt-4">Fleet / Enterprise</h4>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-black text-navy-900">Custom</span>
                <span className="text-xs font-bold text-navy-400 block">per vehicle • per month</span>
              </div>
              <p className="text-xs text-navy-500 font-semibold leading-relaxed">
                For logistics operators, cab fleets, and corporates.
              </p>
              <div className="space-y-3.5 pt-2 border-t border-navy-50">
                {[
                  "Everything in Premium",
                  "Fleet compliance dashboard",
                  "Driver ranking & scoring",
                  "Route risk heatmaps",
                  "API access & webhooks",
                  "Dedicated account manager",
                  "SLA-backed uptime"
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-navy-700 font-semibold">
                    <Check className="w-4 h-4 text-mint-500 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={onOpenDemo}
              className="w-full mt-8 py-3 bg-white border border-navy-200 hover:border-navy-400 text-navy-700 text-xs font-bold rounded-xl cursor-pointer transition-colors"
            >
              Contact Sales
            </button>
          </div>

        </div>

        {/* Government Partnerships Banner */}
        <div className="max-w-5xl mx-auto bg-navy-900 border border-white/5 rounded-3xl p-8 flex flex-col md:flex-row justify-between items-center gap-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-brand-blue-500/10 rounded-full blur-3xl"></div>
          
          <div className="space-y-2 text-center md:text-left z-10">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-amber-500 mx-auto md:mx-0">
              <Compass className="w-5.5 h-5.5 stroke-[2]" />
            </div>
            <h4 className="text-lg font-bold text-white tracking-tight mt-3">Government & Institutional Partnerships</h4>
            <p className="text-xs text-navy-300 max-w-xl leading-relaxed font-semibold">
              Special pricing and integration support for state RTOs, NITI Aayog initiatives, NHAI, and public transport bodies.
            </p>
          </div>

          <button 
            onClick={onOpenDemo}
            className="py-3 px-6 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl shadow-lg cursor-pointer transition-colors shrink-0 z-10"
          >
            Discuss Partnership
          </button>
        </div>

      </div>
    </section>
  );
}
