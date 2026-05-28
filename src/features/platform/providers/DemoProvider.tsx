"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type DemoStep = 
  | "IDLE" 
  | "CROSSING_BORDER" 
  | "OVERSPEEDING_WARNING" 
  | "RISKY_BEHAVIOR" 
  | "CRASH_DETECTED" 
  | "SOS_DISPATCH";

interface DemoContextType {
  currentStep: DemoStep;
  startDemo: () => void;
  resetDemo: () => void;
  demoActive: boolean;
  score: number;
  insuranceRisk: "LOW" | "MODERATE" | "HIGH" | "CRITICAL";
  location: string;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<DemoStep>("IDLE");
  const [demoActive, setDemoActive] = useState(false);
  const [score, setScore] = useState(95);
  const [insuranceRisk, setInsuranceRisk] = useState<"LOW" | "MODERATE" | "HIGH" | "CRITICAL">("LOW");
  const [location, setLocation] = useState("Madhya Pradesh");

  const startDemo = () => {
    setDemoActive(true);
    setCurrentStep("IDLE");
    setScore(95);
    setInsuranceRisk("LOW");
    setLocation("Madhya Pradesh");
    
    // Sequence the demo
    setTimeout(() => {
      setCurrentStep("CROSSING_BORDER");
      setLocation("Maharashtra Border");
    }, 5000);

    setTimeout(() => {
        setCurrentStep("OVERSPEEDING_WARNING");
        setLocation("Mumbai-Pune Expressway");
        setScore(82);
    }, 12000);

    setTimeout(() => {
        setCurrentStep("RISKY_BEHAVIOR");
        setScore(65);
        setInsuranceRisk("HIGH");
    }, 18000);

    setTimeout(() => {
        setCurrentStep("CRASH_DETECTED");
        setScore(45);
        setInsuranceRisk("CRITICAL");
    }, 25000);

    setTimeout(() => {
        setCurrentStep("SOS_DISPATCH");
    }, 28000);
  };

  const resetDemo = () => {
    setDemoActive(false);
    setCurrentStep("IDLE");
    setScore(95);
    setInsuranceRisk("LOW");
    setLocation("Madhya Pradesh");
  };

  return (
    <DemoContext.Provider value={{ currentStep, startDemo, resetDemo, demoActive, score, insuranceRisk, location }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error("useDemo must be used within a DemoProvider");
  }
  return context;
}
