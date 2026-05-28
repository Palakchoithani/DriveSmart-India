"use client";

import { Award, ShieldCheck, Cpu, CheckCircle, ArrowRight } from "lucide-react";

export default function InsuranceIntelligence() {
  const steps = [
    {
      title: "Up to 25% Premium Reduction",
      desc: "DriveScore 85+ qualifies for substantial annual premium discounts, applied automatically at renewal.",
      icon: <Award className="w-5 h-5 text-brand-blue-600" />
    },
    {
      title: "Faster Claim Settlement",
      desc: "DriveSmart telematics reports submitted instantly at point of claim — reducing average settlement from 14 days to 3.",
      icon: <CheckCircle className="w-5 h-5 text-brand-blue-600" />
    },
    {
      title: "Usage-Based Insurance (UBI)",
      desc: "Pay insurance based on how you actually drive — not just demographics, age, or location assumptions.",
      icon: <Cpu className="w-5 h-5 text-brand-blue-600" />
    }
  ];

  const partners = [
    "ICICI Lombard",
    "Bajaj Allianz",
    "HDFC ERGO",
    "New India Assurance",
    "Tata AIG",
    "SBI General"
  ];

  return (
    <section id="insurance" className="w-full py-20 px-6 bg-white font-sans border-t border-navy-100/50">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Layout Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">Insurance Intelligence</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight">
                Safe Driving Directly Lowers Your Premium
              </h2>
              <p className="text-sm text-navy-500 leading-relaxed font-semibold">
                DriveSmart India connects your real-time DriveScore to partner insurers through a secure API. No paper forms. No manual submissions. Your driving earns you savings.
              </p>
            </div>

            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-4 p-5 bg-slate-50/40 border border-navy-100/60 rounded-2xl transition-colors hover:bg-slate-50">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue-50/50 border border-brand-blue-100/40 flex items-center justify-center shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-navy-900">{step.title}</h4>
                    <p className="text-xs text-navy-550 mt-1 leading-relaxed font-medium">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="flex items-center gap-2 py-3 px-6 bg-navy-900 hover:bg-navy-850 text-white text-xs font-bold rounded-xl shadow-lg cursor-pointer transition-colors">
              Explore Insurance Features <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Column: Workflow Diagram & Partners */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* HOW THE INTEGRATION WORKS */}
            <div className="bg-white border border-navy-100 rounded-3xl p-6 shadow-md space-y-4">
              <p className="text-[10px] text-center text-navy-450 font-bold uppercase tracking-wider">How the Integration Works</p>
              
              <div className="flex items-center justify-between py-2 text-center">
                
                {/* Score */}
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full border border-navy-150 flex items-center justify-center font-bold text-xs text-navy-900 bg-slate-50">
                    82
                  </div>
                  <span className="text-[10px] font-bold text-navy-900 mt-2 block">DriveScore</span>
                  <span className="text-[8px] text-navy-450 mt-0.5 leading-none block">From telemetry data</span>
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center flex-1">
                  <span className="text-[9px] text-navy-450 font-semibold mb-1 block">Secure API</span>
                  <div className="w-full flex items-center justify-center text-brand-blue-500">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Shield */}
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full border border-brand-blue-200 bg-brand-blue-50/50 flex items-center justify-center text-brand-blue-600">
                    <ShieldCheck className="w-5.5 h-5.5" />
                  </div>
                  <span className="text-[10px] font-bold text-navy-900 mt-2 block">DriveSmart API</span>
                  <span className="text-[8px] text-mint-600 mt-0.5 leading-none block font-semibold bg-mint-50 px-1 rounded">Consent-gated</span>
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center flex-1">
                  <span className="text-[9px] text-navy-450 font-semibold mb-1 block">Direct</span>
                  <div className="w-full flex items-center justify-center text-brand-blue-500">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Savings */}
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full border border-mint-200 bg-mint-50 flex items-center justify-center font-bold text-xs text-mint-600">
                    -18%
                  </div>
                  <span className="text-[10px] font-bold text-navy-900 mt-2 block">Lower Premium</span>
                  <span className="text-[8px] text-navy-450 mt-0.5 leading-none block">At renewal</span>
                </div>

              </div>
            </div>

            {/* INSURER PARTNERSHIPS */}
            <div className="bg-white border border-navy-100 rounded-3xl p-6 shadow-md space-y-4">
              <p className="text-[10px] text-center text-navy-450 font-bold uppercase tracking-wider">Insurer Partnerships</p>
              
              <div className="grid grid-cols-3 gap-2">
                {partners.map((partner, index) => (
                  <div 
                    key={index}
                    className="p-3 border border-navy-50 bg-slate-50/20 text-center rounded-xl flex items-center justify-center font-bold text-[10px] text-navy-850 hover:bg-slate-50 transition-colors"
                  >
                    {partner}
                  </div>
                ))}
              </div>

              <p className="text-[9.5px] text-center text-navy-450 font-semibold mt-2 block">
                Partnerships live or in integration
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
