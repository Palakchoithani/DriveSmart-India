"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import { useDemo } from "../providers/DemoProvider";
import { notifications as seededNotifications } from "../data";
import type { NotificationItem } from "../types";
import { usePersistentState } from "../hooks/usePersistentState";

type GovernmentAlertCategory = "alert" | "fleet" | "insurance" | "prevention" | "overview";

type GovernmentNotification = NotificationItem & {
  category: GovernmentAlertCategory;
  details: string;
  href: string;
};

export type GovernmentSettings = {
  themeMode: "light" | "dark";
  compactDensity: boolean;
  liveUpdates: boolean;
  animationIntensity: "low" | "medium" | "high";
  stateFilterPreference: "National" | "Maharashtra" | "Karnataka" | "Delhi NCR" | "Tamil Nadu";
  alertSensitivity: "low" | "medium" | "high";
  hotspotThreshold: number;
  emergencyPriority: "low" | "medium" | "high";
  emergencyAlerts: boolean;
  emailNotifications: boolean;
  aiPreventionWarnings: boolean;
  fleetAlerts: boolean;
  language: string;
  timezone: string;
  refreshInterval: "10s" | "30s" | "60s";
  accessibility: boolean;
};

type GovernmentUIContextValue = {
  settings: GovernmentSettings;
  updateSettings: (next: Partial<GovernmentSettings>) => void;
  notifications: GovernmentNotification[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  activeTimeWindow: "24h" | "7d" | "30d";
  setActiveTimeWindow: (value: "24h" | "7d" | "30d") => void;
  activeRegion: GovernmentSettings["stateFilterPreference"];
  setActiveRegion: (value: GovernmentSettings["stateFilterPreference"]) => void;
};

const GovernmentUIContext = createContext<GovernmentUIContextValue | null>(null);

const initialSettings: GovernmentSettings = {
  themeMode: "light",
  compactDensity: false,
  liveUpdates: true,
  animationIntensity: "medium",
  stateFilterPreference: "National",
  alertSensitivity: "medium",
  hotspotThreshold: 80,
  emergencyPriority: "high",
  emergencyAlerts: true,
  emailNotifications: true,
  aiPreventionWarnings: true,
  fleetAlerts: true,
  language: "English",
  timezone: "Asia/Kolkata",
  refreshInterval: "30s",
  accessibility: false,
};

function createNotification(
  title: string,
  body: string,
  type: NotificationItem["type"],
  category: GovernmentAlertCategory,
  href: string,
  details: string
): GovernmentNotification {
  return {
    id: `gov-${category}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title,
    body,
    type,
    timestamp: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
    read: false,
    category,
    href,
    details,
  };
}

export function GovernmentUIProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = usePersistentState<GovernmentSettings>("gov-ui-settings", initialSettings);
  const [notifications, setNotifications] = usePersistentState<GovernmentNotification[]>("gov-ui-notifications", seededNotifications.map((item) => ({
    ...item,
    category: "overview",
    details: item.body,
    href: "/government",
  })));
  const [activeTimeWindow, setActiveTimeWindow] = usePersistentState<"24h" | "7d" | "30d">("gov-ui-time-window", "7d");
  const [activeRegion, setActiveRegion] = usePersistentState<GovernmentSettings["stateFilterPreference"]>("gov-ui-region", "National");
  const { demoActive, currentStep, location, score, insuranceRisk } = useDemo();
  const seenSignals = useRef(new Set<string>());

  const updateSettings = useCallback((next: Partial<GovernmentSettings>) => {
    setSettings({ ...settings, ...next });
  }, [setSettings, settings]);

  const pushNotification = useCallback((next: GovernmentNotification) => {
    setNotifications([next, ...notifications].slice(0, 20));
  }, [setNotifications, notifications]);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(notifications.map((item) => (item.id === id ? { ...item, read: true } : item)));
  }, [setNotifications, notifications]);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(notifications.map((item) => ({ ...item, read: true })));
  }, [setNotifications, notifications]);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, [setNotifications]);

  useEffect(() => {
    if (!settings.liveUpdates || !demoActive) {
      return;
    }

    const nextSignals: Array<GovernmentNotification | null> = [];

    if (currentStep === "CROSSING_BORDER") {
      nextSignals.push(
        createNotification(
          "State boundary intelligence updated",
          `Live corridor controls adjusted for ${location}.`,
          "info",
          "overview",
          "/government",
          `The mission control homepage updated its live risk view for ${location}.`
        )
      );
    }

    if (currentStep === "OVERSPEEDING_WARNING") {
      nextSignals.push(
        createNotification(
          "Overspeeding cluster detected on NH-44",
          "AI camera and fleet telemetry show a growing overspeed pattern.",
          "warning",
          "alert",
          "/government/public-safety-alerts",
          "This will surface in the emergency and public safety alert center and in compliance analytics."
        )
      );
    }

    if (currentStep === "RISKY_BEHAVIOR") {
      nextSignals.push(
        createNotification(
          "Fleet compliance dropped below threshold",
          `Risk score fell to ${score} with a high-risk behavior spike.`,
          "critical",
          "fleet",
          "/government/fleet-monitoring",
          "Fleet dashboards should now prioritise this driver group and raise intervention urgency."
        )
      );
    }

    if (currentStep === "CRASH_DETECTED") {
      nextSignals.push(
        createNotification(
          "Emergency SOS triggered near Bhopal corridor",
          "Impact telemetry indicates a critical emergency dispatch simulation.",
          "critical",
          "alert",
          "/government/public-safety-alerts",
          "The emergency center is now expected to show a dispatch timeline and escalation status."
        )
      );
    }

    if (currentStep === "SOS_DISPATCH") {
      nextSignals.push(
        createNotification(
          "High accident probability detected in Maharashtra",
          `Insurance risk currently reads ${insuranceRisk}.`,
          "warning",
          "insurance",
          "/government/insurance-analytics",
          "Risk probability and underwriting forecast should reflect the latest emergency simulation."
        )
      );
    }

    nextSignals.forEach((notification) => {
      if (!notification) return;
      if (seenSignals.current.has(notification.title)) {
        return;
      }
      seenSignals.current.add(notification.title);
      pushNotification(notification);
    });
  }, [currentStep, demoActive, insuranceRisk, location, score, settings.liveUpdates, pushNotification]);

  const unreadCount = notifications.filter((item) => !item.read).length;

  const value = useMemo<GovernmentUIContextValue>(
    () => ({
      settings,
      updateSettings,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      clearNotifications,
      activeTimeWindow,
      setActiveTimeWindow,
      activeRegion,
      setActiveRegion,
    }),
    [
      activeRegion,
      activeTimeWindow,
      clearNotifications,
      markAllNotificationsRead,
      markNotificationRead,
      notifications,
      settings,
      unreadCount,
      updateSettings,
      setActiveRegion,
      setActiveTimeWindow,
    ]
  );

  return <GovernmentUIContext.Provider value={value}>{children}</GovernmentUIContext.Provider>;
}

export function useGovernmentUI() {
  const context = useContext(GovernmentUIContext);
  if (!context) {
    throw new Error("useGovernmentUI must be used within a GovernmentUIProvider");
  }

  return context;
}
