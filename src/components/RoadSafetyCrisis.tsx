"use client";

import { AlertTriangle, FileSpreadsheet, MapPin, TrendingUp } from "lucide-react";

export default function RoadSafetyCrisis() {
  const cards = [
    {
      icon: <AlertTriangle className="w-5 h-5 text-danger-500" />,
      stat: "1.54L",
      title: "Road Deaths in 2023",
      source: "Source: MoRTH Annual Report",
      bg: "bg-danger-50/40 border-danger-100",
      textColor: "text-danger-700"
    },
    {
      icon: <FileSpreadsheet className="w-5 h-5 text-amber-500" />,
      stat: "7.1Cr",
      title: "Traffic Challans / Year",
      source: "Across all Indian states",
      bg: "bg-amber-50/30 border-amber-100",
      textColor: "text-amber-700"
    },
    {
      icon: <MapPin className="w-5 h-5 text-brand-blue-500" />,
      stat: "28",
      title: "States, Different Laws",
      source: "No unified compliance tool",
      bg: "bg-brand-blue-50/30 border-brand-blue-100",
      textColor: "text-brand-blue-700"
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-mint-500" />,
      stat: "₹80K Cr",
      title: "Motor Insurance Market",
      source: "Growing at 12% CAGR",
      bg: "bg-mint-50/30 border-mint-100",
      textColor: "text-mint-700"
    }
  ];

  return (
    <section className="w-full py-20 px-6 bg-white font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">The Problem</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">
            India's Road Safety Crisis — In Numbers
          </h2>
        </div>

        {/* 4 Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div 
              key={index}
              className={`p-6 border rounded-2xl flex flex-col justify-between h-48 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${card.bg}`}
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-navy-100/50 flex items-center justify-center shadow-sm">
                {card.icon}
              </div>
              <div className="space-y-1">
                <h3 className={`text-3xl font-black tracking-tight ${card.textColor}`}>
                  {card.stat}
                </h3>
                <h4 className="text-sm font-bold text-navy-850">
                  {card.title}
                </h4>
                <p className="text-[11px] text-navy-450 font-medium">
                  {card.source}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
