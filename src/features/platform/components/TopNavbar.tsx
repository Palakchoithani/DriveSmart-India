"use client";

import Link from "next/link";
import { Bell, Menu, Moon, Search, Sun } from "lucide-react";
import { AppSection, ThemeMode } from "../types";
import { classNames } from "../utils";


type TopNavbarProps = {
  activeSection: AppSection;
  onSectionChange: (section: AppSection) => void;
  onOpenMobileMenu: () => void;
  onOpenNotifications: () => void;
  searchValue: string;
  onSearchChange: (val: string) => void;
  theme: ThemeMode;
  onThemeToggle: () => void;
  unreadCount: number;
};

const topTabs: Array<{ id: AppSection; label: string; href: string }> = [
  { id: "driver", label: "Driver", href: "/driver" },
  { id: "government", label: "Gov", href: "/government" },
  { id: "fleet", label: "Fleet", href: "/government/fleet-monitoring" },
  { id: "insurance", label: "Insurance", href: "/government/insurance-analytics" },
  { id: "prevention", label: "Prevention", href: "/government/ai-prevention-engine" },
  { id: "emergency", label: "Emergency", href: "/government/emergency-operations" },
];

export default function TopNavbar({
  activeSection,
  onSectionChange,
  onOpenMobileMenu,
  onOpenNotifications,
  searchValue,
  onSearchChange,
  theme,
  onThemeToggle,
  unreadCount,
}: TopNavbarProps) {
  const isLight = theme === "light";

  return (
    <header className={classNames("sticky top-0 z-40 border-b backdrop-blur-xl", isLight ? "border-[#E5E7EB] bg-white/95" : "border-slate-700 bg-slate-900/95")}>
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className={classNames("rounded-lg border p-2 lg:hidden", isLight ? "border-[#E5E7EB] text-[#6B7280]" : "border-slate-700 text-slate-300")}
            aria-label="Open navigation menu"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className={classNames("grid h-10 w-10 place-items-center rounded-xl", isLight ? "bg-[#071B3B] text-white" : "bg-slate-100 text-slate-900")}>
            DS
          </div>
          <div>
            <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>DriveSmart India</p>
            <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Mobility Compliance SaaS</p>
          </div>
        </div>

        <nav className="hidden items-center gap-2 lg:flex">
          {topTabs.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => {
                // Only update PlatformApp state for sections it actually renders.
                if (item.id === "driver" || item.id === "government") {
                  onSectionChange(item.id);
                }
              }}
              className={classNames(
                "rounded-lg px-3 py-2 text-sm font-medium transition",
                activeSection === item.id
                  ? isLight
                    ? "bg-[#EFF6FF] text-[#0F2B5B]"
                    : "bg-slate-200 text-slate-900"
                  : isLight
                    ? "text-[#6B7280] hover:bg-[#F8FAFC]"
                    : "text-slate-300 hover:bg-slate-800"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-w-0 flex-1 max-w-lg items-center lg:flex">
          <div className={classNames("flex w-full items-center gap-2 rounded-xl border px-3", isLight ? "border-[#E5E7EB] bg-[#F8FAFC]" : "border-slate-700 bg-slate-800")}>
            <Search className={classNames("h-4 w-4", isLight ? "text-[#9CA3AF]" : "text-slate-400")} />
            <input
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search driver, challan, city"
              className={classNames("w-full bg-transparent py-2.5 text-sm outline-none", isLight ? "text-[#0B1324] placeholder:text-[#9CA3AF]" : "text-slate-100 placeholder:text-slate-500")}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onThemeToggle}
            className={classNames("rounded-lg border p-2", isLight ? "border-[#E5E7EB] text-[#6B7280]" : "border-slate-700 text-slate-300")}
            aria-label="Toggle theme"
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            onClick={onOpenNotifications}
            className={classNames("relative rounded-lg border p-2", isLight ? "border-[#E5E7EB] text-[#6B7280]" : "border-slate-700 text-slate-300")}
            aria-label="Open notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 ? <span className="absolute -right-1 -top-1 h-4 min-w-4 rounded-full bg-[#DC2626] px-1 text-[10px] text-white">{unreadCount}</span> : null}
          </button>
        </div>
      </div>
    </header>
  );
}
