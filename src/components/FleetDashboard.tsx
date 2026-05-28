"use client";

import { useState } from "react";
import { Compass, RefreshCw, FileText, AlertTriangle, ShieldCheck } from "lucide-react";

interface Driver {
  name: string;
  vehicleNo: string;
  route: string;
  score: number;
  documents: string;
  status: "Active" | "Warning" | "Alert";
  details: string;
  coords: { x1: number; y1: number; x2: number; y2: number };
}

export default function FleetDashboard() {
  const drivers: Driver[] = [
    {
      name: "Suresh Kumar",
      vehicleNo: "KA-01-AB-1234",
      route: "Bengaluru ➔ Pune",
      score: 94,
      documents: "Valid",
      status: "Active",
      details: "Driving compliant. Safety score in top 5%. Premium savings expected at renewal: 25%. All documentation audited.",
      coords: { x1: 200, y1: 280, x2: 120, y2: 180 }
    },
    {
      name: "Ramesh Yadav",
      vehicleNo: "MH-04-XY-5678",
      route: "Mumbai ➔ Nagpur",
      score: 74,
      documents: "PUC Due",
      status: "Warning",
      details: "PUC certificate expiring in 2 days. Karnataka emission tax validation required before crossing border to avoid ₹10,000 penalty.",
      coords: { x1: 100, y1: 190, x2: 220, y2: 170 }
    },
    {
      name: "Deepa Nair",
      vehicleNo: "TN-09-CD-9012",
      route: "Chennai ➔ Coimbatore",
      score: 88,
      documents: "Valid",
      status: "Active",
      details: "Steady speed consistency on highway corridors. Zero speed limit infractions. Eligible for maximum UBI benefits.",
      coords: { x1: 190, y1: 330, x2: 140, y2: 340 }
    },
    {
      name: "Anil Sharma",
      vehicleNo: "DL-7C-EF-3456",
      route: "Delhi ➔ Jaipur",
      score: 62,
      documents: "Fitness Due",
      status: "Alert",
      details: "Fitness certificate has expired! Heavy vehicle compliance warning. Active police interceptor units mapping near Jaipur bypass.",
      coords: { x1: 150, y1: 60, x2: 130, y2: 100 }
    },
    {
      name: "Priya Krishnan",
      vehicleNo: "AP-16-GH-7890",
      route: "Hyderabad ➔ Chennai",
      score: 91,
      documents: "Valid",
      status: "Active",
      details: "Excellent driving indicators. Average speed is within safe ranges (68 km/h). Safe driving streak active.",
      coords: { x1: 180, y1: 260, x2: 190, y2: 320 }
    }
  ];

  const [selectedDriverIndex, setSelectedDriverIndex] = useState<number>(0);
  const selectedDriver = drivers[selectedDriverIndex];

  return (
    <section id="fleet" className="w-full py-20 px-6 bg-slate-50/50 font-sans border-t border-navy-100/50">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">Enterprise Fleet</p>
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight mt-1">
              Fleet Compliance Dashboard
            </h2>
            <p className="text-sm text-navy-500 font-semibold mt-1">
              Centralised command centre for logistics operators. Monitor every vehicle, driver, route, and document in real time.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold text-mint-700 bg-mint-50 border border-mint-100 rounded-full">
              <span className="w-1.5 h-1.5 bg-mint-500 rounded-full animate-pulse"></span>
              Live Commands
            </span>
            <span className="text-xs font-bold text-navy-400 bg-white border border-navy-100 px-3 py-1 rounded-lg flex items-center gap-1.5">
              <RefreshCw className="w-3 h-3 text-navy-450 animate-spin" /> Sync: 09:41 IST
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Vehicles", val: 148, change: "Active", color: "text-navy-900 border-navy-150" },
            { label: "Compliant Vehicles", val: 127, change: "85.8% Pass", color: "text-mint-600 border-mint-100 bg-mint-50/10" },
            { label: "Active Routes", val: 34, change: "Tracking Live", color: "text-amber-600 border-amber-100 bg-amber-50/10" },
            { label: "Pending Alerts", val: 9, change: "Action Required", color: "text-danger-600 border-danger-100 bg-danger-50/10" }
          ].map((stat, i) => (
            <div key={i} className={`p-5 border rounded-2xl bg-white transition-all hover:shadow-md ${stat.color}`}>
              <p className="text-[10px] text-navy-400 font-bold uppercase tracking-wider">{stat.label}</p>
              <h4 className="text-2xl font-extrabold tracking-tight mt-1">{stat.val}</h4>
              <p className="text-[9px] font-bold text-navy-450 mt-1 uppercase tracking-wider">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Interactive Mapping & Status Table Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Side: Route Tracking Visualizer (SVG Map) */}
          <div className="lg:col-span-4 bg-white border border-navy-100 rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-navy-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-brand-blue-500" /> Live Vehicle Tracking — India Routes
              </h4>
              
              {/* Map Canvas wrapper */}
              <div className="relative h-64 bg-slate-50 border border-navy-100/50 rounded-2xl overflow-hidden flex items-center justify-center">
                {/* Simulated India Outline Map */}
                <svg className="w-full h-full max-w-[280px]" viewBox="0 0 320 400" fill="none">
                  {/* Outline boundary of India (Simulated simplified curves) */}
                  <path 
                    d="M130 30 C150 40, 160 30, 170 30 C180 35, 190 50, 180 65 C170 80, 200 100, 210 110 C220 120, 250 140, 260 170 C270 200, 250 230, 230 250 C210 270, 200 300, 190 320 C180 340, 185 365, 170 375 C155 385, 140 375, 130 365 C120 355, 100 340, 95 320 C90 300, 100 280, 110 260 C120 240, 85 220, 75 190 C65 160, 80 140, 90 120 C100 100, 115 80, 130 50 Z" 
                    fill="rgba(37, 99, 235, 0.03)" 
                    stroke="rgba(15, 23, 42, 0.15)" 
                    strokeWidth="1.5" 
                    strokeDasharray="4 4"
                  />
                  
                  {/* Active Selected Route */}
                  <line 
                    x1={selectedDriver.coords.x1} 
                    y1={selectedDriver.coords.y1} 
                    x2={selectedDriver.coords.x2} 
                    y2={selectedDriver.coords.y2} 
                    stroke="#2563eb" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeDasharray="5 5"
                  />
                  
                  {/* Route Marker Dots */}
                  <circle cx={selectedDriver.coords.x1} cy={selectedDriver.coords.y1} r="5" fill="#0f172a" />
                  <circle cx={selectedDriver.coords.x2} cy={selectedDriver.coords.y2} r="5" fill="#10b981" />
                  
                  {/* Moving Vehicle Dot */}
                  <circle cx={(selectedDriver.coords.x1 + selectedDriver.coords.x2)/2} cy={(selectedDriver.coords.y1 + selectedDriver.coords.y2)/2} r="4" fill="#ef4444" className="animate-pulse">
                    <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
                  </circle>

                  {/* Major State Center Indicators */}
                  <text x="135" y="80" fill="rgba(15, 23, 42, 0.3)" fontSize="8" fontWeight="bold">DL</text>
                  <text x="105" y="180" fill="rgba(15, 23, 42, 0.3)" fontSize="8" fontWeight="bold">MH</text>
                  <text x="175" y="325" fill="rgba(15, 23, 42, 0.3)" fontSize="8" fontWeight="bold">TN</text>
                  <text x="170" y="270" fill="rgba(15, 23, 42, 0.3)" fontSize="8" fontWeight="bold">AP</text>
                  <text x="150" y="295" fill="rgba(15, 23, 42, 0.3)" fontSize="8" fontWeight="bold">KA</text>
                </svg>
              </div>
            </div>

            {/* Selected Driver Quick Details card */}
            <div className="mt-4 p-4 border border-navy-100 bg-slate-50/40 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-navy-800">
                <span>Route Insight: {selectedDriver.name}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] uppercase ${
                  selectedDriver.status === "Active" ? "bg-mint-50 text-mint-700" :
                  selectedDriver.status === "Warning" ? "bg-amber-50 text-amber-700" : "bg-danger-50 text-danger-700"
                }`}>{selectedDriver.status}</span>
              </div>
              <p className="text-xs text-navy-500 leading-relaxed font-medium">
                {selectedDriver.details}
              </p>
            </div>
          </div>

          {/* Right Side: Driver Compliance status table */}
          <div className="lg:col-span-8 bg-white border border-navy-100 rounded-3xl p-6 flex flex-col justify-between">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-navy-100 text-xs font-bold text-navy-400 uppercase tracking-wider">
                    <th className="pb-3.5 pl-2">Driver</th>
                    <th className="pb-3.5">Vehicle No.</th>
                    <th className="pb-3.5">Current Route</th>
                    <th className="pb-3.5 text-center">DriveScore</th>
                    <th className="pb-3.5">Documents</th>
                    <th className="pb-3.5 pr-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-50">
                  {drivers.map((drv, idx) => {
                    const isSelected = selectedDriverIndex === idx;
                    return (
                      <tr 
                        key={idx}
                        onClick={() => setSelectedDriverIndex(idx)}
                        className={`text-xs font-semibold text-navy-800 cursor-pointer transition-colors ${
                          isSelected 
                            ? "bg-brand-blue-50/45 border-l-4 border-l-brand-blue-600 font-bold" 
                            : "hover:bg-navy-50/20"
                        }`}
                      >
                        <td className="py-4 pl-2 font-bold text-navy-950">{drv.name}</td>
                        <td className="py-4 text-navy-500">{drv.vehicleNo}</td>
                        <td className="py-4 flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5 text-navy-400 shrink-0" /> {drv.route}
                        </td>
                        <td className="py-4 text-center">
                          <span className={`px-2 py-0.5 rounded font-bold ${
                            drv.score >= 85 ? "bg-mint-50 text-mint-700" :
                            drv.score >= 70 ? "bg-brand-blue-50 text-brand-blue-700" : "bg-danger-50 text-danger-700"
                          }`}>{drv.score}</span>
                        </td>
                        <td className="py-4 flex items-center gap-1">
                          {drv.documents === "Valid" ? (
                            <ShieldCheck className="w-3.5 h-3.5 text-mint-600" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5 text-danger-500" />
                          )}
                          <span className={drv.documents !== "Valid" ? "text-danger-600 font-bold" : "text-navy-600"}>
                            {drv.documents}
                          </span>
                        </td>
                        <td className="py-4 pr-2">
                          <span className={`px-2.5 py-1.5 rounded-full text-[10px] font-bold ${
                            drv.status === "Active" ? "bg-mint-50 border border-mint-100 text-mint-600" :
                            drv.status === "Warning" ? "bg-amber-50 border border-amber-100 text-amber-600" :
                            "bg-danger-50 border border-danger-100 text-danger-600"
                          }`}>{drv.status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center border-t border-navy-100 pt-4 mt-6 text-xs text-navy-450 font-semibold">
              <span>Showing 5 of 148 active fleet vehicles</span>
              <button className="text-brand-blue-600 hover:underline">View Full Dashboard →</button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
