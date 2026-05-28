"use client";

import { useEffect, useState } from "react";
import { Line, Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

// Register ChartJS elements
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function SafetyAnalytics() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 1. Line Chart Data: Monthly Incidents (Before vs After)
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Before DriveSmart",
        data: [14, 12, 16, 11, 13, 10],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239, 68, 68, 0.05)",
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
      },
      {
        label: "After DriveSmart",
        data: [8, 7.5, 9, 5.5, 4.5, 4.5],
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.05)",
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
      }
    ]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          boxWidth: 8,
          font: { size: 10, weight: "bold" as const, family: "sans-serif" },
          color: "#475569"
        }
      },
      tooltip: {
        titleFont: { size: 11, weight: "bold" as const },
        bodyFont: { size: 10 }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#94a3b8", font: { size: 9 } }
      },
      y: {
        min: 0,
        max: 20,
        ticks: { stepSize: 4, color: "#94a3b8", font: { size: 9 } },
        grid: { color: "#f1f5f9" }
      }
    }
  };

  // 2. Donut Chart Data: Fleet Score Distribution
  const donutData = {
    labels: ["Excellent (85+)", "Good (70-84)", "Average (55-69)", "At Risk (<55)"],
    datasets: [
      {
        data: [34, 41, 18, 7],
        backgroundColor: ["#10b981", "#2563eb", "#f59e0b", "#ef4444"],
        borderWidth: 2,
        borderColor: "#ffffff"
      }
    ]
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: { display: false },
      tooltip: {
        bodyFont: { size: 10 }
      }
    }
  };

  // 3. Bar Chart Data: Challan Violations by State (Monthly Avg)
  const barData = {
    labels: ["MH", "KA", "DL", "TN", "GJ", "RJ"],
    datasets: [
      {
        label: "Avg Monthly Challans",
        data: [450, 380, 340, 290, 220, 190],
        backgroundColor: [
          "#ef4444",
          "#f59e0b",
          "#f59e0b",
          "#2563eb",
          "#2563eb",
          "#2563eb"
        ],
        borderRadius: 8,
        barThickness: 24,
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { bodyFont: { size: 10 } }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#475569", font: { size: 10, weight: "bold" as const } }
      },
      y: {
        min: 0,
        max: 600,
        ticks: { stepSize: 150, color: "#94a3b8", font: { size: 9 } },
        grid: { color: "#f1f5f9" }
      }
    }
  };

  if (!mounted) {
    return (
      <section id="analytics" className="w-full py-20 px-6 bg-slate-50/50 font-sans border-t border-navy-100/50">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="h-64 flex items-center justify-center text-navy-400">Loading Cohort Analytics...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="analytics" className="w-full py-20 px-6 bg-slate-50/50 font-sans border-t border-navy-100/50">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue-600">Safety Analytics</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">
            Measurable Impact on Indian Roads
          </h2>
          <p className="text-sm text-navy-500 font-semibold leading-relaxed">
            From 12 pilot logistics companies and 1,400+ vehicles across 6 states. 90-day cohort data.
          </p>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { tag: "+18 pts", label: "Score Improvement", sub: "After 90 days avg", color: "text-mint-600 border-mint-100 bg-mint-50/10" },
            { tag: "34%", label: "Challan Reduction", sub: "Fleet average", color: "text-brand-blue-600 border-brand-blue-100 bg-brand-blue-50/10" },
            { tag: "41%", label: "Accident Rate Drop", sub: "Pilot fleet data", color: "text-mint-600 border-mint-100 bg-mint-50/10" },
            { tag: "₹4,200", label: "Premium Savings", sub: "Per vehicle/year", color: "text-brand-blue-600 border-brand-blue-100 bg-brand-blue-50/10" }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-5 border border-navy-100 rounded-2xl flex flex-col justify-between h-36">
              <span className="text-2xl font-black tracking-tight text-navy-900">{item.tag}</span>
              <div>
                <h5 className="text-xs font-bold text-navy-850 leading-snug">{item.label}</h5>
                <p className="text-[10px] text-navy-450 font-semibold mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Layout: 2 Column Row (Line and Donut) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Column Left: Monthly incidents line chart */}
          <div className="lg:col-span-8 bg-white border border-navy-100 rounded-3xl p-6 flex flex-col justify-between min-h-[360px]">
            <div>
              <h4 className="text-xs font-bold text-navy-800 uppercase tracking-wider">Monthly Incidents — Before vs After DriveSmart</h4>
              <p className="text-[10px] text-navy-400 font-semibold mt-1">Pilot fleet • 200 vehicles • Jan-Jun 2025</p>
            </div>
            
            <div className="flex-1 min-h-[220px] max-h-[260px] mt-4 relative">
              <Line data={lineData} options={lineOptions} />
            </div>
          </div>

          {/* Column Right: Donut chart */}
          <div className="lg:col-span-4 bg-white border border-navy-100 rounded-3xl p-6 flex flex-col justify-between min-h-[360px]">
            <div>
              <h4 className="text-xs font-bold text-navy-800 uppercase tracking-wider">Fleet Score Distribution</h4>
              <p className="text-[10px] text-navy-400 font-semibold mt-1">All enrolled vehicles</p>
            </div>

            <div className="relative h-44 flex items-center justify-center my-4">
              <Doughnut data={donutData} options={donutOptions} />
              <div className="absolute flex flex-col items-center">
                <span className="text-xs font-bold text-navy-400 uppercase tracking-wider leading-none">Compliant</span>
                <span className="text-2xl font-black text-navy-900 mt-1">75%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-navy-500">
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-mint-500 rounded-full shrink-0"></span> Excellent (85+) <span className="text-navy-900 ml-auto">34%</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-brand-blue-500 rounded-full shrink-0"></span> Good (70-84) <span className="text-navy-900 ml-auto">41%</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-amber-500 rounded-full shrink-0"></span> Average (55-69) <span className="text-navy-900 ml-auto">18%</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-danger-500 rounded-full shrink-0"></span> At Risk (&lt;55) <span className="text-navy-900 ml-auto">7%</span></div>
            </div>
          </div>

        </div>

        {/* Bottom row: Bar Chart (Challan Violations by State) */}
        <div className="bg-white border border-navy-100 rounded-3xl p-6 min-h-[260px] flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-navy-800 uppercase tracking-wider">Challan Violations by State (Monthly Avg.)</h4>
            <p className="text-[10px] text-navy-400 font-semibold mt-1">Tracked fleet vehicles only • Top 6 states</p>
          </div>
          
          <div className="flex-1 min-h-[160px] max-h-[200px] mt-4 relative">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

      </div>
    </section>
  );
}
