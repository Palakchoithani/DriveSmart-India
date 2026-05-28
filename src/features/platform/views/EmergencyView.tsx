"use client";

import { useState, useEffect } from "react";
import { Siren, Activity, PhoneCall, AlertOctagon, HeartPulse, CheckCircle } from "lucide-react";
import { ThemeMode } from "../types";
import { useDemo } from "../providers/DemoProvider";
import { classNames } from "../utils";

type EmergencyViewProps = {
  theme: ThemeMode;
};

export default function EmergencyView({ theme }: EmergencyViewProps) {
  const isLight = theme === "light";
  const { demoActive, currentStep } = useDemo();
  const [simulationState, setSimulationState] = useState<"idle" | "detecting" | "dispatching" | "dispatched">("idle");
  const [countdown, setCountdown] = useState(10);
  
  const triggerCrash = () => {
    if(simulationState !== "idle") return;
    setSimulationState("detecting");
    setCountdown(10);
    
    // Simulate detecting crash semantics and waiting for driver reaction
    setTimeout(() => {
      setSimulationState("dispatching");
    }, 2000);
  };
  
  useEffect(() => {
    if (simulationState === "dispatching") {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        setSimulationState("dispatched");
      }
    }
  }, [simulationState, countdown]);

  // Drive demo-driven transitions: when demo signals a crash, mirror that here
  useEffect(() => {
    if (!demoActive) return;

    if (currentStep === "CRASH_DETECTED") {
      // start detection
      setSimulationState("detecting");
      setCountdown(10);
      setTimeout(() => {
        setSimulationState("dispatching");
      }, 1500);
    }

    if (currentStep === "SOS_DISPATCH") {
      setSimulationState("dispatched");
    }
  }, [demoActive, currentStep]);

  const cancelSOS = () => {
    setSimulationState("idle");
    setCountdown(10);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#DC2626]" : "text-red-400")}>
          Emergency Intelligence
        </p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>
          Crash detection & SOS automation.
        </h1>
        <p className={classNames("max-w-2xl text-sm leading-relaxed", isLight ? "text-[#4B5563]" : "text-slate-400")}>
          Real-time severity classification tying 9-axis telemetry to emergency dispatch services instantly. If the driver is unresponsive, authorities are auto-notified.
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <article className={classNames("rounded-xl border p-6 flex flex-col items-center justify-center min-h-[350px] text-center", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-800 bg-slate-900", simulationState === "detecting" && "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900")}>
          
          {simulationState === "idle" && (
            <>
              <Activity className="h-16 w-16 text-slate-400 mb-4 opacity-50" />
              <h3 className={classNames("text-lg font-semibold", isLight ? "text-slate-900" : "text-slate-100")}>System Monitoring Active</h3>
              <p className={classNames("text-sm mt-2 max-w-sm", isLight ? "text-slate-500" : "text-slate-400")}>Sensors are scanning for high-G impacts, rollover signatures, and sudden deceleration.</p>
              <button 
                onClick={triggerCrash}
                className="mt-6 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm"
              >
                Simulate Major Impact
              </button>
            </>
          )}

          {simulationState === "detecting" && (
            <>
              <AlertOctagon className="h-16 w-16 text-red-600 animate-pulse mb-4" />
              <h3 className="text-xl font-bold text-red-600 dark:text-red-500">SEVERE IMPACT DETECTED</h3>
              <p className={classNames("text-sm mt-2 font-mono", isLight ? "text-slate-800" : "text-slate-300")}>Force: 42G • Deployment: Airbag</p>
              <p className="text-sm mt-1 animate-pulse text-red-600 font-semibold">Analyzing driver responsiveness...</p>
            </>
          )}

          {simulationState === "dispatching" && (
            <>
              <Siren className="h-16 w-16 text-red-600 animate-bounce mb-4" />
              <h3 className="text-2xl font-bold text-red-600 dark:text-red-500">AUTO-DISPATCH IN {countdown}S</h3>
              <p className={classNames("text-sm mt-2 bg-red-100 text-red-800 px-3 py-1 rounded-full dark:bg-red-900/50 dark:text-red-200 font-semibold")}>Driver unresponsive.</p>
              <div className="flex gap-3 mt-6">
                <button 
                  onClick={cancelSOS}
                  className="px-6 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-sm font-semibold transition-colors"
                >
                  I'm Okay (Cancel)
                </button>
              </div>
            </>
          )}

          {simulationState === "dispatched" && (
            <>
              <CheckCircle className="h-16 w-16 text-emerald-500 mb-4" />
              <h3 className="text-xl font-bold text-emerald-600 dark:text-emerald-500">EMERGENCY SERVICES DISPATCHED</h3>
              <p className={classNames("text-sm mt-2 mb-6", isLight ? "text-slate-600" : "text-slate-400")}>Ambulance and highway patrol have been routed to coordinates 28.5355° N, 77.3910° E with estimated ETA of 7 minutes.</p>
              <button 
                onClick={cancelSOS}
                className="px-6 py-2 border border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 rounded-lg text-sm font-semibold transition-colors"
              >
                Reset Simulator
              </button>
            </>
          )}
          
        </article>

        <div className="space-y-4">
          <h3 className={classNames("text-sm font-semibold", isLight ? "text-slate-800" : "text-slate-200")}>Telemetry Feed</h3>
          
          <div className={classNames("rounded-xl border p-4 space-y-3 font-mono text-xs", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-slate-700" : "border-slate-800 bg-slate-900 text-slate-300")}>
            <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <span>Accelerometer (X,Y,Z)</span>
              <span>{simulationState === "idle" ? "0.02, 1.0, 0.05" : simulationState === "detecting" ? "-42.1, 8.4, 12.2" : "0.0, 1.0, 0.0"} G</span>
            </div>
            <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <span>Airbag Deployment</span>
              <span className={simulationState === "idle" ? "text-emerald-500" : "text-red-500 font-bold"}>
                {simulationState === "idle" ? "Negative" : "DEPLOYED"}
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <span>ECall Status</span>
              <span>
                {simulationState === "idle" ? "Standby" : simulationState === "detecting" ? "Preparing" : simulationState === "dispatching" ? "Connecting..." : "Connected"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Vital Signs (Watch)</span>
              <span className="flex items-center gap-1">
                <HeartPulse className="h-3 w-3 text-red-500 animate-pulse" />
                {simulationState === "idle" ? "72 BPM" : "142 BPM"}
              </span>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}