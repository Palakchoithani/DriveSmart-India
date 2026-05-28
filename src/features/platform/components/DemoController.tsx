"use client";

import React from "react";
import { useDemo } from "../providers/DemoProvider";
import { Play, RotateCcw, Activity } from "lucide-react";

export default function DemoController() {
  const { startDemo, resetDemo, demoActive, currentStep } = useDemo();

  if (!demoActive) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={startDemo}
          className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-xl hover:bg-blue-500 transition-all animate-pulse"
        >
          <Play className="h-5 w-5" />
          START CINEMATIC DEMO
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <div className="rounded-lg bg-slate-900 border border-slate-700 p-4 text-white shadow-2xl w-72">
        <div className="flex items-center justify-between mb-3 border-b border-slate-700 pb-2">
          <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm">
            <Activity className="h-4 w-4 animate-spin" />
            LIVE DEMO ACTIVE
          </div>
          <button onClick={resetDemo} className="text-slate-400 hover:text-white">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
        <div className="text-sm font-medium">Current Event:</div>
        <div className="text-lg font-bold text-red-400 mt-1">
          {currentStep.replace(/_/g, " ")}
        </div>
      </div>
    </div>
  );
}
