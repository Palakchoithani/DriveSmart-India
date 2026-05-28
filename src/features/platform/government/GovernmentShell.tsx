"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  ChevronRight,
  Globe,
  LogOut,
  Menu,
  Radar,
  Shield,
  Siren,
  Sparkles,
  SlidersHorizontal,
  Truck,
  BrainCircuit,
  MapPinned,
  BarChart3,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import useAuth from "@/features/auth/useAuth";
import { classNames } from "../utils";
import { useGovernmentUI, type GovernmentSettings } from "./GovernmentUIContext";

type GovernmentShellProps = {
  children: ReactNode;
};

const navItems = [
  { label: "Overview", href: "/government", icon: Radar },
  { label: "Fleet Intelligence", href: "/government/fleet-monitoring", icon: Truck },
  { label: "Insurance Intelligence", href: "/government/insurance-analytics", icon: Sparkles },
  { label: "Hotspot Intelligence", href: "/government/hotspot-intelligence", icon: MapPinned },
  { label: "Emergency Alerts", href: "/government/public-safety-alerts", icon: Siren, badge: 3 },
  { label: "Compliance Intelligence", href: "/government/interstate-analytics", icon: BarChart3 },
  { label: "AI Prevention Engine", href: "/government/ai-prevention-engine", icon: BrainCircuit },
  { label: "Settings", href: "/government/settings", icon: Settings },
];

const topSwitches = navItems.slice(0, 7);

function getSectionLabel(pathname: string) {
  const matched = navItems.find((item) => item.href === pathname || (item.href !== "/government" && pathname.startsWith(item.href)));
  return matched?.label ?? "Overview";
}

function ToggleSwitch({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-slate-300 hover:bg-slate-50"
    >
      <div>
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      <span className={classNames("relative inline-flex h-6 w-11 shrink-0 rounded-full transition", checked ? "bg-[#0F2B5B]" : "bg-slate-300")}>
        <span className={classNames("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition", checked ? "left-[22px]" : "left-0.5")} />
      </span>
    </button>
  );
}

function DrawerShell({
  title,
  subtitle,
  open,
  onClose,
  children,
}: {
  title: string;
  subtitle: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/35 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-[440px] flex-col border-l border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.24)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">{subtitle}</p>
                <h2 className="mt-1 text-xl font-semibold text-slate-950">{title}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300 hover:text-slate-900"
                aria-label="Close drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}

export default function GovernmentShell({ children }: GovernmentShellProps) {
  const pathname = usePathname();
  const { signOut } = useAuth();
  const {
    settings,
    updateSettings,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    activeRegion,
    setActiveRegion,
  } = useGovernmentUI();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [severityFilter, setSeverityFilter] = useState<"all" | "info" | "warning" | "critical" | "success">("all");
  const [expandedNotificationId, setExpandedNotificationId] = useState<string | null>(null);
  const activeLabel = getSectionLabel(pathname);
  const animationDuration = settings.animationIntensity === "low" ? 0.16 : settings.animationIntensity === "high" ? 0.32 : 0.22;
  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => severityFilter === "all" || item.type === severityFilter);
  }, [notifications, severityFilter]);

  const rootTone = settings.themeMode === "dark" ? "bg-[#06101f] text-slate-100" : "bg-[#F4F7FB] text-[#0B1324]";
  const topBarTone = settings.themeMode === "dark" ? "border-slate-800 bg-slate-950/90" : "border-slate-200/80 bg-white/90";
  const fadedEdge = settings.themeMode === "dark" ? "from-[#06101f]" : "from-white";

  return (
    <div className={classNames("min-h-screen", rootTone)}>
      <header className={classNames("sticky top-0 z-40 border-b backdrop-blur-xl", topBarTone)}>
        <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button className={classNames("rounded-xl border p-2 lg:hidden", settings.themeMode === "dark" ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-500")} aria-label="Open navigation">
              <Menu className="h-4 w-4" />
            </button>
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#071B3B] text-white shadow-lg shadow-slate-300/40">
              <Shield className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className={classNames("text-xs font-semibold uppercase tracking-[0.32em]", settings.themeMode === "dark" ? "text-slate-400" : "text-slate-500")}>National Transport Command</p>
              <h1 className={classNames("truncate text-lg font-semibold tracking-tight", settings.themeMode === "dark" ? "text-slate-100" : "text-[#0B1324]")}>Government Control Center</h1>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className={classNames("hidden rounded-full border px-4 py-2 text-sm lg:flex", settings.themeMode === "dark" ? "border-slate-800 bg-slate-900 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-600")}>
              {activeLabel}
            </div>
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen(true);
                setSettingsOpen(false);
              }}
              className={classNames("relative rounded-xl border p-2 transition", settings.themeMode === "dark" ? "border-slate-800 text-slate-300 hover:border-slate-700" : "border-slate-200 text-slate-500 hover:border-slate-300")}
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 ? <span className="absolute -right-1 -top-1 h-4 min-w-4 rounded-full bg-[#DC2626] px-1 text-[10px] text-white">{unreadCount}</span> : null}
            </button>
            <button
              type="button"
              onClick={() => {
                setSettingsOpen(true);
                setNotificationsOpen(false);
              }}
              className={classNames("inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition", settings.themeMode === "dark" ? "border-slate-800 bg-slate-900 text-slate-100 hover:border-slate-700" : "border-slate-200 bg-white text-[#0B1324] hover:border-slate-300")}
              aria-label="Open settings"
            >
              <Settings className="h-4 w-4" />
              Settings
            </button>
            <button
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-xl bg-[#071B3B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B2D63]"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>

        <div className={classNames("relative border-t", settings.themeMode === "dark" ? "border-slate-800 bg-slate-950/95" : "border-slate-200/80 bg-white/95")}>
          <div className={classNames("pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r", fadedEdge, "to-transparent")} />
          <div className={classNames("pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l", fadedEdge, "to-transparent")} />
          <div className="mx-auto max-w-[1600px] px-4 py-3 sm:px-6 lg:px-8">
            <div className="scrollbar-hide overflow-x-auto overflow-y-hidden [-webkit-overflow-scrolling:touch]">
              <div className="relative flex min-w-max items-center gap-2 pb-1">
                {topSwitches.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href !== "/government" && pathname.startsWith(item.href));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={classNames(
                        "group relative inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-200",
                        isActive
                          ? "border-[#0F2B5B] bg-[#EFF6FF] text-[#0F2B5B] shadow-[0_8px_24px_rgba(15,43,91,0.12)]"
                          : settings.themeMode === "dark"
                            ? "border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:bg-slate-800 hover:text-slate-100"
                            : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="gov-active-tab"
                          transition={{ duration: animationDuration, ease: "easeInOut" }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#EFF6FF] to-white"
                        />
                      ) : null}
                      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
                        <Icon className={classNames("h-4 w-4 transition-transform duration-200 group-hover:scale-105", isActive ? "text-[#0F2B5B]" : "text-slate-400")} />
                        <span>{item.label}</span>
                        {typeof item.badge === "number" ? (
                          <span className={classNames("inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold", isActive ? "bg-[#0F2B5B] text-white" : "bg-[#DBEAFE] text-[#0F2B5B]")}>{item.badge}</span>
                        ) : null}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-0 lg:grid-cols-[292px_minmax(0,1fr)]">
        <aside className={classNames("hidden min-h-[calc(100vh-73px)] border-r px-4 py-5 lg:block", settings.themeMode === "dark" ? "border-slate-800 bg-slate-950/80" : "border-slate-200 bg-white")}>
          <div className={classNames("sticky top-[88px] space-y-5", settings.compactDensity ? "space-y-3" : "space-y-5")}>
            <div>
              <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", settings.themeMode === "dark" ? "text-slate-400" : "text-slate-500")}>Modules</p>
              <div className={classNames("mt-4 space-y-1", settings.compactDensity ? "space-y-0.5" : "space-y-1")}>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href !== "/government" && pathname.startsWith(item.href));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={classNames(
                        "flex items-center justify-between rounded-2xl border px-3 py-3 text-sm font-medium transition",
                        isActive
                          ? "border-[#0F2B5B] bg-[#EFF6FF] text-[#0F2B5B] shadow-sm"
                          : settings.themeMode === "dark"
                            ? "border-transparent text-slate-300 hover:border-slate-800 hover:bg-slate-900 hover:text-slate-100"
                            : "border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </span>
                      {isActive ? <ChevronRight className="h-4 w-4" /> : null}
                    </Link>
                  );
                })}
              </div>
            </div>

              <div className={classNames("rounded-3xl border p-4", settings.themeMode === "dark" ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50")}>
                <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", settings.themeMode === "dark" ? "text-slate-400" : "text-slate-500")}>Live inbox</p>
              <div className="mt-3 space-y-3">
                  {notifications.slice(0, 3).map((item) => (
                    <div key={item.id} className={classNames("rounded-2xl p-3 shadow-sm", settings.themeMode === "dark" ? "bg-slate-950" : "bg-white")}>
                    <div className="flex items-center justify-between gap-2">
                        <p className={classNames("text-sm font-semibold", settings.themeMode === "dark" ? "text-slate-100" : "text-slate-900")}>{item.title}</p>
                      <span className={classNames("rounded-full px-2 py-0.5 text-[10px] font-semibold", item.type === "critical" ? "bg-[#FEF2F2] text-[#DC2626]" : item.type === "warning" ? "bg-[#FEF3C7] text-[#D97706]" : item.type === "success" ? "bg-[#ECFDF5] text-[#059669]" : "bg-[#EFF6FF] text-[#0F2B5B]")}>{item.type}</span>
                    </div>
                      <p className={classNames("mt-1 text-xs leading-5", settings.themeMode === "dark" ? "text-slate-400" : "text-slate-500")}>{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

          <main className={classNames("min-h-[calc(100vh-73px)] px-4 py-5 sm:px-6 lg:px-8", settings.compactDensity ? "py-3" : "py-5")}>
          <motion.div
            key={pathname}
              initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
              transition={{ duration: animationDuration, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>
      </div>

        <DrawerShell
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          subtitle="Government Settings"
          title="Command center preferences"
        >
          <div className="space-y-6">
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#0F2B5B]" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Dashboard Preferences</h3>
              </div>
              <ToggleSwitch label="Dark / light mode" description="Switch the command center between bright and low-light layouts." checked={settings.themeMode === "dark"} onChange={(value) => updateSettings({ themeMode: value ? "dark" : "light" })} />
              <ToggleSwitch label="Compact view" description="Tighten the spacing for dense enterprise monitoring." checked={settings.compactDensity} onChange={(value) => updateSettings({ compactDensity: value })} />
              <ToggleSwitch label="Live updates" description="Keep incoming alerts and telemetry flowing continuously." checked={settings.liveUpdates} onChange={(value) => updateSettings({ liveUpdates: value })} />
              <label className="block rounded-2xl border border-slate-200 bg-white p-4">
                <span className="text-sm font-semibold text-slate-900">Animation intensity</span>
                <p className="mt-1 text-sm text-slate-500">Controls motion richness in the shell and tab transitions.</p>
                <select
                  value={settings.animationIntensity}
                  onChange={(event) => updateSettings({ animationIntensity: event.target.value as GovernmentSettings["animationIntensity"] })}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </label>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <MapPinned className="h-4 w-4 text-[#0F2B5B]" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Government Control Preferences</h3>
              </div>
              <label className="block rounded-2xl border border-slate-200 bg-white p-4">
                <span className="text-sm font-semibold text-slate-900">State filter preference</span>
                <select
                  value={activeRegion}
                  onChange={(event) => setActiveRegion(event.target.value as GovernmentSettings["stateFilterPreference"])}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option value="National">National</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                </select>
              </label>
              <label className="block rounded-2xl border border-slate-200 bg-white p-4">
                <span className="text-sm font-semibold text-slate-900">Alert sensitivity</span>
                <select
                  value={settings.alertSensitivity}
                  onChange={(event) => updateSettings({ alertSensitivity: event.target.value as GovernmentSettings["alertSensitivity"] })}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </label>
              <label className="block rounded-2xl border border-slate-200 bg-white p-4">
                <span className="text-sm font-semibold text-slate-900">Hotspot threshold: {settings.hotspotThreshold}%</span>
                <input
                  type="range"
                  min={50}
                  max={98}
                  value={settings.hotspotThreshold}
                  onChange={(event) => updateSettings({ hotspotThreshold: Number(event.target.value) })}
                  className="mt-3 w-full accent-[#0F2B5B]"
                />
              </label>
              <label className="block rounded-2xl border border-slate-200 bg-white p-4">
                <span className="text-sm font-semibold text-slate-900">Emergency alert priority</span>
                <select
                  value={settings.emergencyPriority}
                  onChange={(event) => updateSettings({ emergencyPriority: event.target.value as GovernmentSettings["emergencyPriority"] })}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </label>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-[#0F2B5B]" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Notification Settings</h3>
              </div>
              <ToggleSwitch label="Emergency alerts" description="Show critical emergency dispatch activity in real time." checked={settings.emergencyAlerts} onChange={(value) => updateSettings({ emergencyAlerts: value })} />
              <ToggleSwitch label="Email notifications" description="Mirror selected command-center alerts to email." checked={settings.emailNotifications} onChange={(value) => updateSettings({ emailNotifications: value })} />
              <ToggleSwitch label="AI prevention warnings" description="Surface proactive coaching and prevention warnings." checked={settings.aiPreventionWarnings} onChange={(value) => updateSettings({ aiPreventionWarnings: value })} />
              <ToggleSwitch label="Fleet alerts" description="Keep fleet compliance and fatigue alerts visible." checked={settings.fleetAlerts} onChange={(value) => updateSettings({ fleetAlerts: value })} />
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-[#0F2B5B]" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">System Settings</h3>
              </div>
              <label className="block rounded-2xl border border-slate-200 bg-white p-4">
                <span className="text-sm font-semibold text-slate-900">Language</span>
                <select
                  value={settings.language}
                  onChange={(event) => updateSettings({ language: event.target.value })}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Marathi</option>
                  <option>Tamil</option>
                </select>
              </label>
              <label className="block rounded-2xl border border-slate-200 bg-white p-4">
                <span className="text-sm font-semibold text-slate-900">Timezone</span>
                <select
                  value={settings.timezone}
                  onChange={(event) => updateSettings({ timezone: event.target.value })}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option value="Asia/Kolkata">Asia/Kolkata</option>
                  <option value="Asia/Dubai">Asia/Dubai</option>
                  <option value="UTC">UTC</option>
                </select>
              </label>
              <label className="block rounded-2xl border border-slate-200 bg-white p-4">
                <span className="text-sm font-semibold text-slate-900">Refresh interval</span>
                <select
                  value={settings.refreshInterval}
                  onChange={(event) => updateSettings({ refreshInterval: event.target.value as GovernmentSettings["refreshInterval"] })}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
                >
                  <option value="10s">10 seconds</option>
                  <option value="30s">30 seconds</option>
                  <option value="60s">60 seconds</option>
                </select>
              </label>
              <ToggleSwitch label="Accessibility enhancements" description="Increase contrast and interaction clarity for operations mode." checked={settings.accessibility} onChange={(value) => updateSettings({ accessibility: value })} />
            </section>
          </div>
        </DrawerShell>

        <DrawerShell
          open={notificationsOpen}
          onClose={() => setNotificationsOpen(false)}
          subtitle="Live Notification Center"
          title="Recent government alerts"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {(["all", "critical", "warning", "info", "success"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSeverityFilter(item)}
                  className={classNames(
                    "rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition",
                    severityFilter === item ? "bg-[#0F2B5B] text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  )}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Unread notifications: {unreadCount}</p>
                <p className="text-sm text-slate-500">Dynamic alerts driven by demo mode, compliance, and emergency simulation.</p>
              </div>
              <button onClick={markAllNotificationsRead} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300">
                Mark all read
              </button>
            </div>

            <div className="space-y-3">
              {filteredNotifications.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500">No notifications match the active filter.</div>
              ) : (
                filteredNotifications.map((item) => (
                  <article key={item.id} className={classNames("rounded-2xl border p-4 transition", item.read ? "border-slate-200 bg-white" : "border-[#0F2B5B]/20 bg-[#EFF6FF]")}> 
                    <button type="button" onClick={() => setExpandedNotificationId(expandedNotificationId === item.id ? null : item.id)} className="flex w-full items-start justify-between gap-3 text-left">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={classNames("inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold", item.type === "critical" ? "bg-[#FEF2F2] text-[#DC2626]" : item.type === "warning" ? "bg-[#FEF3C7] text-[#D97706]" : item.type === "success" ? "bg-[#ECFDF5] text-[#059669]" : "bg-[#EFF6FF] text-[#0F2B5B]")}>{item.type}</span>
                          <span className="text-xs text-slate-400">{item.timestamp}</span>
                        </div>
                        <h3 className="mt-2 text-sm font-semibold text-slate-950">{item.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{item.body}</p>
                      </div>
                      <span className="rounded-full border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600">{item.read ? "Read" : "Unread"}</span>
                    </button>
                    {expandedNotificationId === item.id ? (
                      <div className="mt-3 space-y-3 border-t border-slate-200 pt-3 text-sm text-slate-600">
                        <p>{item.details}</p>
                        <div className="flex flex-wrap gap-2">
                          <Link href={item.href} onClick={() => setNotificationsOpen(false)} className="rounded-xl bg-[#0F2B5B] px-3 py-2 text-xs font-semibold text-white">
                            Open related section
                          </Link>
                          <button type="button" onClick={() => markNotificationRead(item.id)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
                            Mark as read
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </article>
                ))
              )}
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <button onClick={() => setNotificationsOpen(false)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="h-4 w-4" />
                Keep panel open state preserved
              </button>
              <button onClick={clearNotifications} className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-600">
                <Trash2 className="h-4 w-4" />
                Clear notifications
              </button>
            </div>
          </div>
        </DrawerShell>
    </div>
  );
}
