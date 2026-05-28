"use client";

import { useMemo, useState } from "react";
import {
  notifications,
} from "./data";
import {
  AppSection,
  NotificationItem,
  ThemeMode,
} from "./types";
import TopNavbar from "./components/TopNavbar";
import Sidebar from "./components/Sidebar";
import MobileBottomNav from "./components/MobileBottomNav";
import Drawer from "./components/Drawer";
import NotificationList from "./components/NotificationList";
import DashboardView from "./views/DashboardView";
import GovernmentDashboardView from "./views/GovernmentDashboardView";
import { classNames } from "./utils";
import DemoController from "./components/DemoController";

function getTimestamp() {
  return new Date().toLocaleString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour12: true,
  });
}

export default function PlatformApp() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [activeSection, setActiveSection] = useState<AppSection>("driver");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const [notificationItems, setNotificationItems] = useState<NotificationItem[]>(notifications);

  const unreadCount = useMemo(() => notificationItems.filter((item) => !item.read).length, [notificationItems]);

  const applySearch = (value: string) => {
    setSearchValue(value);

    if (!value.trim()) return;

    const query = value.toLowerCase();
    // Map query intents to one of the two primary interfaces.
    if (query.includes("driver") || query.includes("home") || query.includes("route") || query.includes("toll") || query.includes("fastag") || query.includes("sos") || query.includes("crash") || query.includes("speed")) {
      setActiveSection("driver");
      return;
    }

    // Everything else (fleet, insurance, prevention, emergency, hotspots, risk)
    // routes to the Government Control Center which aggregates analytics.
    if (query.includes("government") || query.includes("hotspot") || query.includes("fleet") || query.includes("vehicle") || query.includes("insurance") || query.includes("risk") || query.includes("prevent") || query.includes("ai") || query.includes("emergency") || query.includes("sos") || query.includes("crash")) {
      setActiveSection("government");
      return;
    }
  };

  const markAllRead = () => {
    setNotificationItems((current) => current.map((item) => ({ ...item, read: true })));
  };

  const toggleNotificationRead = (id: string) => {
    setNotificationItems((current) => current.map((item) => (item.id === id ? { ...item, read: !item.read } : item)));
  };

  const closeAllDrawers = () => {
    setMobileMenuOpen(false);
    setNotificationsOpen(false);
  };

  return (
    <main className={classNames("min-h-screen", theme === "light" ? "bg-[#F8FAFC] text-[#0B1324]" : "bg-slate-950 text-slate-100")}>
      <DemoController />
      <TopNavbar
        activeSection={activeSection}
        onSectionChange={(section) => {
          setActiveSection(section);
          closeAllDrawers();
        }}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenNotifications={() => setNotificationsOpen(true)}
        searchValue={searchValue}
        onSearchChange={applySearch}
        theme={theme}
        onThemeToggle={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
        unreadCount={unreadCount}
      />

      <div className="mx-auto flex w-full max-w-375">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={(section) => {
            setActiveSection(section);
            closeAllDrawers();
          }}
          items={[]}
          theme={theme}
        />

        <section className="min-h-[calc(100vh-73px)] w-full px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-8">
          {activeSection === "driver" ? <DashboardView theme={theme} /> : null}
          {activeSection === "government" ? <GovernmentDashboardView theme={theme} /> : null}
        </section>
      </div>

      <MobileBottomNav
        activeSection={activeSection}
        onSectionChange={(section) => {
          setActiveSection(section);
          closeAllDrawers();
        }}
        theme={theme}
      />

      <Drawer isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} title="Navigation menu">
        <div className="space-y-2">
          {(["driver", "government"] as AppSection[]).map((id) => (
            <button
              key={id}
              onClick={() => {
                setActiveSection(id);
                setMobileMenuOpen(false);
              }}
              className={classNames(
                "w-full rounded-lg px-3 py-2 text-left text-sm font-medium",
                id === activeSection
                  ? theme === "light"
                    ? "bg-[#EFF6FF] text-[#0F2B5B]"
                    : "bg-slate-200 text-slate-900"
                  : theme === "light"
                    ? "border border-[#E5E7EB] text-[#6B7280]"
                    : "border border-slate-700 bg-slate-800 text-slate-300"
              )}
            >
              {id === "driver" ? "Driver" : "Government"}
            </button>
          ))}
        </div>
      </Drawer>

      <Drawer isOpen={notificationsOpen} onClose={() => setNotificationsOpen(false)} title="Notifications">
        <NotificationList items={notificationItems} theme={theme} onMarkAllRead={markAllRead} onToggleRead={toggleNotificationRead} />
      </Drawer>
    </main>
  );
}
