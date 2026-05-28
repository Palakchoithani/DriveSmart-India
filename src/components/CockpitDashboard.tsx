"use client";

import { useState, useEffect } from "react";
import { AlertTriangle, Compass, ShieldAlert, Zap, Phone, HeartPulse, RefreshCw, Eye, EyeOff, Radio, Trash2 } from "lucide-react";

interface LogEntry {
  time: string;
  type: "toll" | "hazard" | "dms" | "info";
  message: string;
  impact?: string;
}

export default function CockpitDashboard() {
  const [speed, setSpeed] = useState(75);
  const [fuel, setFuel] = useState(84);
  const [dmsState, setDmsState] = useState<"normal" | "fatigue">("normal");
  const [activeState, setActiveState] = useState("MH"); // Maharashtra
  const [fastagBalance, setFastagBalance] = useState(1450);
  const [sosActive, setSosActive] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([
    { time: "23:02:15", type: "info", message: "GPS initialized. Active location: Pune Highway (NH-48)", impact: "All systems OK" },
    { time: "23:04:10", type: "toll", message: "FASTag balance checked. Active status: Healthy", impact: "₹1,450" }
  ]);
  const [alertText, setAlertText] = useState<string | null>(null);

  // Speed limit rules database
  const stateSpeedLimits: Record<string, number> = {
    "MH": 100, // Maharashtra
    "KA": 110, // Karnataka
    "DL": 80,  // Delhi
    "RJ": 90   // Rajasthan
  };

  const currentLimit = stateSpeedLimits[activeState] || 100;

  // Handle overspeeding trigger
  useEffect(() => {
    if (speed > currentLimit) {
      setAlertText(`SPEED LIMIT EXCEEDED: Capped at ${currentLimit} km/h inside ${activeState} boundary!`);
      // Trigger subtle speech synthesis alert
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(`Warning. Speed limit exceeded. Capped at ${currentLimit}.`);
        msg.rate = 1.1;
        window.speechSynthesis.speak(msg);
      }
    } else {
      setAlertText(null);
    }
  }, [speed, activeState, currentLimit]);

  // Handle driver drowsiness DMS state triggers
  const toggleDmsState = (state: "normal" | "fatigue") => {
    setDmsState(state);
    const newLog: LogEntry = {
      time: new Date().toTimeString().split(" ")[0],
      type: "dms",
      message: state === "fatigue" 
        ? "DMS Alarm: Drowsiness / micro-sleep indicators detected." 
        : "DMS Check: Driver attention level restored.",
      impact: state === "fatigue" ? "High Risk" : "Normal"
    };
    setLogs((prev) => [newLog, ...prev]);

    if (state === "fatigue") {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance("Alert. Drowsiness detected. Please pull over safely.");
        window.speechSynthesis.speak(msg);
      }
    }
  };

  // Cross Toll Plaza simulation
  const handleTollCross = () => {
    if (fastagBalance >= 80) {
      const currentBal = fastagBalance - 80;
      setFastagBalance(currentBal);
      const newLog: LogEntry = {
        time: new Date().toTimeString().split(" ")[0],
        type: "toll",
        message: `FASTag Debit: Toll Plaza Khed-Shivapur (${activeState}).`,
        impact: "-₹80"
      };
      setLogs((prev) => [newLog, ...prev]);
    } else {
      const newLog: LogEntry = {
        time: new Date().toTimeString().split(" ")[0],
        type: "toll",
        message: `Toll Block: FASTag balance critical.`,
        impact: "Declined"
      };
      setLogs((prev) => [newLog, ...prev]);
    }
  };

  // Add hazard manually (pothole simulation)
  const triggerPotholeScan = () => {
    const newLog: LogEntry = {
      time: new Date().toTimeString().split(" ")[0],
      type: "hazard",
      message: "AI Pothole Sensor: Massive rut clusters detected 40m ahead.",
      impact: "Slow down"
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  return (
    <div className="w-full bg-slate-900 border border-white/5 rounded-3xl p-6 relative overflow-hidden font-sans text-white">
      
      {/* Background scanner sweep lines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800/40 via-slate-900 to-slate-950 pointer-events-none z-0"></div>
      
      {/* SOS Alert Modal */}
      {sosActive && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-red-500/30 rounded-3xl p-8 text-center space-y-6 animate-pulse">
            <div className="w-16 h-16 bg-red-950/40 border border-red-500/50 rounded-full flex items-center justify-center text-red-500 mx-auto">
              <Radio className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-red-400 tracking-tight">SOS BEACON ACTIVE</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                Transmitting geo-coordinates `18.5204° N, 73.8567° E` to NHAI Road Patrol & local ambulances. Emergency responders dispatched.
              </p>
            </div>
            <button
              onClick={() => setSosActive(false)}
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl cursor-pointer"
            >
              Cancel SOS Beacon
            </button>
          </div>
        </div>
      )}

      {/* Main Grid content */}
      <div className="relative z-10 space-y-6">
        
        {/* Speedometer & Alerts Banner */}
        {alertText && (
          <div className="bg-red-950/40 border border-red-500/30 p-3 rounded-2xl flex items-center gap-2.5 text-red-400 text-xs font-bold animate-pulse">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{alertText}</span>
          </div>
        )}

        {/* State Toggle Header */}
        <div className="flex justify-between items-center bg-slate-950/40 border border-white/5 rounded-2xl p-4">
          <div>
            <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Geolocation</h4>
            <div className="flex items-center gap-2 mt-1">
              <Compass className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: "12s" }} />
              <span className="text-sm font-black">Pune-Kolhapur Corridor (NH-48)</span>
            </div>
          </div>
          <div className="flex gap-1.5 bg-slate-900 border border-white/5 rounded-xl p-1">
            {["MH", "KA", "DL", "RJ"].map((st) => (
              <button
                key={st}
                onClick={() => {
                  setActiveState(st);
                  const newLog: LogEntry = {
                    time: new Date().toTimeString().split(" ")[0],
                    type: "info",
                    message: `Crossed boundary. Entering ${st} State jurisdiction. Rules updated.`,
                    impact: `Speed Limit: ${stateSpeedLimits[st]}km/h`
                  };
                  setLogs((prev) => [newLog, ...prev]);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  activeState === st
                    ? "bg-cyan-500 text-slate-950 shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Cockpit layout grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          
          {/* Section 1: SVG Telemetry Dials */}
          <div className="bg-slate-950/30 border border-white/5 rounded-3xl p-5 flex flex-col justify-between items-center text-center">
            <h5 className="text-[9px] text-slate-400 font-bold uppercase tracking-wider w-full text-left">Telemetry Cockpit</h5>
            
            {/* Speed Dial SVG */}
            <div className="relative py-6 w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="72" cy="72" r="54" fill="transparent" stroke="#1e293b" strokeWidth="6" />
                <circle
                  cx="72"
                  cy="72"
                  r="54"
                  fill="transparent"
                  stroke={speed > currentLimit ? "#f87171" : "#06b6d4"}
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 54}
                  strokeDashoffset={2 * Math.PI * 54 * (1 - speed / 160)}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-black">{speed}</span>
                <span className="text-[9px] text-slate-400 font-bold leading-none">KM/H</span>
              </div>
            </div>

            {/* Adjust speed dials buttons */}
            <div className="flex gap-2 w-full">
              <button
                onClick={() => setSpeed((prev) => Math.max(0, prev - 10))}
                className="flex-1 py-2 bg-slate-900 border border-white/5 hover:bg-slate-800 text-xs font-bold rounded-xl cursor-pointer"
              >
                Brake
              </button>
              <button
                onClick={() => setSpeed((prev) => Math.min(160, prev + 10))}
                className="flex-1 py-2 bg-slate-900 border border-white/5 hover:bg-slate-800 text-xs font-bold rounded-xl cursor-pointer"
              >
                Accelerate
              </button>
            </div>
          </div>

          {/* Section 2: Driver Drowsiness Camera Simulator */}
          <div className={`border rounded-3xl p-5 flex flex-col justify-between transition-all ${
            dmsState === "fatigue"
              ? "bg-red-950/20 border-red-500/40 neon-border-red"
              : "bg-slate-950/30 border-white/5"
          }`}>
            <div className="flex justify-between items-start">
              <div>
                <h5 className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Driver Camera Feed</h5>
                <p className="text-xs font-bold text-white mt-1">DMS Attention Track</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-wide border ${
                dmsState === "normal"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-red-500/10 border-red-500/30 text-red-400"
              }`}>
                {dmsState === "normal" ? "Normal" : "Fatigue Active"}
              </span>
            </div>

            {/* Simulated camera feed box */}
            <div className="relative h-24 bg-slate-950 border border-white/5 rounded-xl overflow-hidden flex items-center justify-center my-4">
              {dmsState === "normal" ? (
                <>
                  <Eye className="w-8 h-8 text-emerald-400 animate-pulse" />
                  <span className="absolute bottom-2 left-2 text-[8px] text-emerald-400 font-bold uppercase tracking-widest">
                    Scanner Active • 98%
                  </span>
                </>
              ) : (
                <>
                  <EyeOff className="w-8 h-8 text-red-500 animate-bounce" />
                  <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>
                  <span className="absolute bottom-2 left-2 text-[8px] text-red-500 font-bold uppercase tracking-widest">
                    ALARM ACTIVE • Drowsy
                  </span>
                </>
              )}
            </div>

            <div className="flex gap-2 w-full">
              <button
                onClick={() => toggleDmsState("normal")}
                className={`flex-1 py-2 text-[10px] font-bold rounded-xl cursor-pointer border ${
                  dmsState === "normal"
                    ? "bg-emerald-500 text-slate-950 border-emerald-500"
                    : "bg-slate-900 border-white/5 text-slate-400 hover:text-white"
                }`}
              >
                Simulate Alert
              </button>
              <button
                onClick={() => toggleDmsState("fatigue")}
                className={`flex-1 py-2 text-[10px] font-bold rounded-xl cursor-pointer border ${
                  dmsState === "fatigue"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-slate-900 border-white/5 text-slate-400 hover:text-white"
                }`}
              >
                Simulate Drowsy
              </button>
            </div>
          </div>

          {/* Section 3: Smart Actions Controls */}
          <div className="bg-slate-950/30 border border-white/5 rounded-3xl p-5 flex flex-col justify-between">
            <h5 className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Quick Actions</h5>
            
            <div className="space-y-2.5 my-4">
              {/* FASTag balances */}
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold leading-none">FASTag Balance</span>
                  <span className={`text-sm font-black mt-1 block ${fastagBalance < 200 ? "text-red-400" : "text-white"}`}>
                    ₹{fastagBalance}
                  </span>
                </div>
                <button
                  onClick={handleTollCross}
                  className="px-3 py-1.5 bg-slate-900 border border-white/5 hover:bg-slate-800 text-[10px] font-bold rounded-lg cursor-pointer"
                >
                  Cross Toll Plaza (-₹80)
                </button>
              </div>

              {/* Road Scanner */}
              <div className="flex justify-between items-center pt-2.5 border-t border-white/5">
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold leading-none">Pothole Scanner</span>
                  <span className="text-xs text-slate-300 font-semibold mt-1 block">Active v2 Sensor</span>
                </div>
                <button
                  onClick={triggerPotholeScan}
                  className="px-3 py-1.5 bg-slate-900 border border-white/5 hover:bg-slate-800 text-[10px] font-bold rounded-lg cursor-pointer"
                >
                  Trigger Sensor
                </button>
              </div>
            </div>

            <button
              onClick={() => setSosActive(true)}
              className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-xl shadow-lg cursor-pointer flex items-center justify-center gap-1.5 animate-pulse"
            >
              <Phone className="w-3.5 h-3.5" /> Emergency SOS Beacon
            </button>
          </div>

        </div>

        {/* Console Log Feed */}
        <div className="bg-slate-950/60 border border-white/5 rounded-3xl p-5">
          <div className="flex justify-between items-center mb-3">
            <h5 className="text-[9px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-cyan-400" /> Compliance & DMS Console Feed
            </h5>
            <button 
              onClick={() => setLogs([])}
              className="text-[9px] text-slate-500 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3 h-3" /> Clear Console
            </button>
          </div>

          <div className="h-32 overflow-y-auto space-y-2 pr-2 text-xs font-mono">
            {logs.length === 0 ? (
              <p className="text-slate-600 italic py-4 text-center">Console feed cleared. Drive securely.</p>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="flex justify-between items-center py-1 border-b border-white/5">
                  <div className="flex gap-2">
                    <span className="text-slate-500">[{log.time}]</span>
                    <span className={`font-bold ${
                      log.type === "toll" ? "text-cyan-400" :
                      log.type === "hazard" ? "text-amber-400" :
                      log.type === "dms" ? "text-red-400" : "text-slate-300"
                    }`}>
                      {log.message}
                    </span>
                  </div>
                  {log.impact && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      log.impact.includes("-") ? "text-cyan-400 bg-cyan-950/30" :
                      log.impact.includes("Risk") || log.impact.includes("Declined") ? "text-red-400 bg-red-950/30" :
                      log.impact.includes("Limit") ? "text-amber-400 bg-amber-950/30" : "text-slate-400 bg-slate-950/30"
                    }`}>
                      {log.impact}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
