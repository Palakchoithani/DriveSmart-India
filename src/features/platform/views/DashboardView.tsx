"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle,
  CreditCard,
  Info,
  MapPin,
  Play,
  Radio,
  ShieldAlert,
  Zap,
} from "lucide-react";
import { ThemeMode } from "../types";
import { useDemo } from "../providers/DemoProvider";
import { classNames } from "../utils";

type DashboardViewProps = {
  theme: ThemeMode;
};

// Simulated route data for the demo
const routeData = [
  {
    time: 0,
    state: "Maharashtra",
    speedLimit: 80,
    fastag: 1250,
    distance: 0,
    msg: "Starting journey. Speed limit is 80 km/h.",
    type: "info",
  },
  {
    time: 3,
    state: "Maharashtra",
    speedLimit: 80,
    fastag: 1250,
    distance: 4.2,
    msg: "Driving smoothly. Safe corridor.",
    type: "safe",
  },
  {
    time: 6,
    state: "Maharashtra",
    speedLimit: 60,
    fastag: 1250,
    distance: 8.5,
    msg: "Accident-prone curve ahead. Reduce speed.",
    type: "hazard",
  },
  {
    time: 9,
    state: "Maharashtra",
    speedLimit: 80,
    fastag: 900,
    distance: 15.1,
    msg: "Crossed Khed Shivapur Toll Plaza. ₹350 deducted.",
    type: "toll",
  },
  {
    time: 14,
    state: "Karnataka",
    speedLimit: 100,
    fastag: 900,
    distance: 28.0,
    msg: "Entering Karnataka. Speed limit updated to 100 km/h. Strict seatbelt enforcement active.",
    type: "system",
  },
  {
    time: 18,
    state: "Karnataka",
    speedLimit: 100,
    fastag: 900,
    distance: 36.5,
    msg: "Heavy rain reported 10km ahead. Visibility low.",
    type: "hazard",
  },
  {
    time: 22,
    state: "Karnataka",
    speedLimit: 100,
    fastag: 900,
    distance: 45.2,
    msg: "Arriving at destination limits.",
    type: "info",
  },
];

type AlertItem = { id: string; text: string; type: string };

export default function DashboardView({ theme }: DashboardViewProps) {
  const isLight = theme === "light";

  const { demoActive, currentStep, location } = useDemo();

  const [simulationActive, setSimulationActive] = useState(false);
  const [ticker, setTicker] = useState(0);

  const [currentState, setCurrentState] = useState(routeData[0].state);
  const [speedLimit, setSpeedLimit] = useState(routeData[0].speedLimit);
  const [fastagBal, setFastagBal] = useState(routeData[0].fastag);
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  const endOfRoute = ticker > 22;

  useEffect(() => {
    if (!demoActive) return;

    setCurrentState(location);

    if (currentStep === "IDLE") {
      setSpeedLimit(80);
      setCurrentSpeed(75);
      setAlerts([
        { id: `demo-${Date.now()}`, text: "Starting journey in Madhya Pradesh.", type: "info" },
      ]);
      return;
    }

    if (currentStep === "CROSSING_BORDER") {
      setSpeedLimit(100);
      setCurrentSpeed(95);
      setAlerts((prev) =>
        [
          {
            id: `demo-${Date.now()}`,
            text: "Entering Maharashtra. Speed limit updated to 100 km/h. Strict seatbelt enforcement active.",
            type: "system",
          },
          ...prev,
        ].slice(0, 5)
      );
      return;
    }

    if (currentStep === "OVERSPEEDING_WARNING") {
      setSpeedLimit(80);
      setCurrentSpeed(125);
      setAlerts((prev) =>
        [
          {
            id: `demo-${Date.now()}`,
            text: "Accident-prone curve ahead. Reduce speed.",
            type: "hazard",
          },
          ...prev,
        ].slice(0, 5)
      );
      return;
    }

    if (currentStep === "RISKY_BEHAVIOR") {
      setCurrentSpeed(135);
      setAlerts((prev) =>
        [{ id: `demo-${Date.now()}`, text: "Reckless lane switching detected.", type: "hazard" }, ...prev].slice(0, 5)
      );
      return;
    }

    if (currentStep === "CRASH_DETECTED") {
      setCurrentSpeed(0);
      setAlerts((prev) =>
        [
          {
            id: `demo-${Date.now()}`,
            text: "CRITICAL: Impact detected. Speed dropped to 0.",
            type: "hazard",
          },
          ...prev,
        ].slice(0, 5)
      );
      return;
    }

    if (currentStep === "SOS_DISPATCH") {
      setCurrentSpeed(0);
      setAlerts((prev) =>
        [
          {
            id: `demo-${Date.now()}`,
            text: "Highway Patrol dispatched to location.",
            type: "system",
          },
          ...prev,
        ].slice(0, 5)
      );
    }
  }, [demoActive, currentStep, location]);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (!demoActive && simulationActive && !endOfRoute) {
      interval = setInterval(() => {
        setTicker((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [simulationActive, endOfRoute, demoActive]);

  useEffect(() => {
    if (!simulationActive) {
      setCurrentSpeed(0);
      return;
    }
    if (endOfRoute) return;

    if (ticker === 6) {
      setCurrentSpeed(72);
    } else if (ticker === 7) {
      setCurrentSpeed(42);
    } else {
      const base = speedLimit - 5;
      setCurrentSpeed(base + Math.floor(Math.random() * 8) - 4);
    }
  }, [ticker, simulationActive, speedLimit, endOfRoute]);

  useEffect(() => {
    const event = routeData.find((e) => e.time === ticker);
    if (!event) return;

    setCurrentState(event.state);
    setSpeedLimit(event.speedLimit);
    setFastagBal(event.fastag);

    const newAlert: AlertItem = {
      id: `alert-${ticker}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      text: event.msg,
      type: event.type,
    };
    setAlerts((prev) => [newAlert, ...prev].slice(0, 5));
  }, [ticker]);

  const toggleSimulation = () => {
    if (!simulationActive && endOfRoute) {
      setTicker(0);
      setAlerts([]);
      setCurrentSpeed(0);
      setCurrentState(routeData[0].state);
    }
    setSimulationActive((v) => !v);
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "hazard":
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case "safe":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "toll":
        return <CreditCard className="h-5 w-5 text-blue-500" />;
      case "system":
        return <Radio className="h-5 w-5 text-purple-500" />;
      default:
        return <Info className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p
            className={classNames(
              "text-xs font-semibold uppercase tracking-[0.28em]",
              isLight ? "text-[#6B7280]" : "text-slate-400"
            )}
          >
            Driver Agent Interface
          </p>
          <h1
            className={classNames(
              "text-3xl font-semibold tracking-tight",
              isLight ? "text-[#0B1324]" : "text-slate-100"
            )}
          >
            Live Route & Hazards.
          </h1>
          <p
            className={classNames(
              "max-w-2xl text-sm leading-relaxed",
              isLight ? "text-[#4B5563]" : "text-slate-400"
            )}
          >
            Simulates dynamic toll updates, inter-state law changes, and real-time hazard detection affecting driver score.
          </p>
        </div>

        <button
          onClick={toggleSimulation}
          disabled={demoActive}
          className={classNames(
            "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold text-white shadow-lg transition-all active:scale-95",
            demoActive
              ? "bg-slate-500 cursor-not-allowed opacity-50"
              : simulationActive
                ? "bg-red-600 hover:bg-red-700"
                : "bg-blue-600 hover:bg-blue-700"
          )}
        >
          {demoActive
            ? "Global Demo Running"
            : simulationActive
              ? "Stop Simulation"
              : endOfRoute
                ? "Restart Demo Route"
                : "Start Live Simulation"}
          {!simulationActive && !demoActive && <Play className="h-4 w-4" fill="currentColor" />}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article
          className={classNames(
            "rounded-2xl border p-5 shadow-sm transition-all",
            isLight ? "border-slate-200 bg-white" : "border-slate-800 bg-slate-900",
            currentSpeed > speedLimit ? "ring-2 ring-red-500 ring-offset-2" : ""
          )}
        >
          <div className="flex items-center justify-between">
            <p
              className={classNames(
                "text-xs font-bold uppercase",
                isLight ? "text-slate-500" : "text-slate-400"
              )}
            >
              Cruising Speed
            </p>
            <Zap className={classNames("h-4 w-4", currentSpeed > speedLimit ? "text-red-500" : "text-yellow-500")} />
          </div>
          <div className="mt-4 flex items-end gap-2">
            <span className={classNames("text-5xl font-black tracking-tighter", isLight ? "text-slate-900" : "text-slate-50")}>
              {currentSpeed}
            </span>
            <span className={classNames("mb-1 text-sm font-bold", isLight ? "text-slate-500" : "text-slate-400")}>km/h</span>
          </div>
        </article>

        <article className={classNames("rounded-2xl border p-5 shadow-sm", isLight ? "border-slate-200 bg-white" : "border-slate-800 bg-slate-900")}>
          <div className="flex items-center justify-between">
            <p
              className={classNames(
                "text-xs font-bold uppercase",
                isLight ? "text-slate-500" : "text-slate-400"
              )}
            >
              Current State Law
            </p>
            <MapPin className="h-4 w-4 text-purple-500" />
          </div>
          <div className="mt-4">
            <p className={classNames("text-2xl font-bold", isLight ? "text-slate-900" : "text-slate-50")}>{currentState}</p>
            <p className="mt-1 text-sm font-semibold text-blue-600 dark:text-blue-400">Limit: {speedLimit} km/h</p>
          </div>
        </article>

        <article className={classNames("rounded-2xl border p-5 shadow-sm", isLight ? "border-slate-200 bg-white" : "border-slate-800 bg-slate-900")}>
          <div className="flex items-center justify-between">
            <p
              className={classNames(
                "text-xs font-bold uppercase",
                isLight ? "text-slate-500" : "text-slate-400"
              )}
            >
              FASTag Balance
            </p>
            <CreditCard className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-4">
            <p className={classNames("text-3xl font-bold", isLight ? "text-slate-900" : "text-slate-50")}>₹{fastagBal}</p>
            <p className="mt-1 text-xs font-medium text-slate-500">Auto-deduct active</p>
          </div>
        </article>

        <article
          className={classNames(
            "rounded-2xl border p-5 shadow-sm bg-gradient-to-br",
            currentSpeed <= speedLimit
              ? isLight
                ? "from-emerald-50 to-white"
                : "from-emerald-950/30 to-slate-900"
              : isLight
                ? "from-red-50 to-white"
                : "from-red-950/30 to-slate-900"
          )}
        >
          <div className="flex items-center justify-between">
            <p
              className={classNames(
                "text-xs font-bold uppercase",
                currentSpeed <= speedLimit
                  ? "text-emerald-700 dark:text-emerald-500"
                  : "text-red-700 dark:text-red-500"
              )}
            >
              Compliance Status
            </p>
            {currentSpeed <= speedLimit ? (
              <CheckCircle className="h-4 w-4 text-emerald-600" />
            ) : (
              <ShieldAlert className="h-4 w-4 text-red-600 animate-pulse" />
            )}
          </div>
          <div className="mt-4">
            <p
              className={classNames(
                "text-lg font-bold",
                currentSpeed <= speedLimit
                  ? "text-emerald-800 dark:text-emerald-400"
                  : "text-red-800 dark:text-red-400"
              )}
            >
              {currentSpeed <= speedLimit ? "Safe Operation" : "Violation Detected!"}
            </p>
            <p
              className={classNames(
                "mt-1 text-xs font-medium",
                currentSpeed <= speedLimit
                  ? "text-emerald-600/80 dark:text-emerald-500/80"
                  : "text-red-600/80 dark:text-red-500/80"
              )}
            >
              {currentSpeed <= speedLimit
                ? "No infractions in progress"
                : `Overspeeding by ${currentSpeed - speedLimit} km/h recorded.`}
            </p>
          </div>
        </article>
      </div>

      <div className={classNames("rounded-2xl border", isLight ? "border-slate-200 bg-white" : "border-slate-800 bg-slate-900")}>
        <div className={classNames("border-b px-6 py-4", isLight ? "border-slate-200" : "border-slate-800")}>
          <h3 className={classNames("font-bold", isLight ? "text-slate-800" : "text-slate-100")}>Real-time Agent Alerts</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {alerts.length === 0 ? (
            <div className="p-8 text-center text-sm font-medium text-slate-500">
              {endOfRoute ? "Journey completed." : "Start simulation to receive live hazard and toll alerts."}
            </div>
          ) : (
            alerts.map((alert, idx) => (
              <div
                key={alert.id}
                className={classNames(
                  "flex items-start gap-4 p-5 transition-all",
                  idx === 0 ? "bg-slate-50/50 dark:bg-slate-800/50" : "opacity-75"
                )}
              >
                <div className="mt-0.5 shrink-0 rounded-full bg-white p-2 shadow-sm dark:bg-slate-800">
                  {getAlertIcon(alert.type)}
                </div>
                <div>
                  <p className={classNames("text-sm font-bold", isLight ? "text-slate-900" : "text-slate-100")}>
                    {alert.type === "hazard"
                      ? "Hazard Warning"
                      : alert.type === "system"
                        ? "Law Update"
                        : "System Update"}
                  </p>
                  <p className={classNames("mt-1 text-sm leading-relaxed", isLight ? "text-slate-600" : "text-slate-400")}>{alert.text}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

