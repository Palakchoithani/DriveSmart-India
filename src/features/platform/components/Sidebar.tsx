"use client";

import Link from "next/link";
import { AppSection, ThemeMode } from "../types";
import { classNames } from "../utils";

type SidebarProps = {
  activeSection: AppSection;
  onSectionChange: (section: AppSection) => void;
  items: Array<{ id: AppSection; label: string; href: string }>;
  theme: ThemeMode;
  title?: string;
};

export default function Sidebar({ activeSection, onSectionChange, items, theme, title = "Platform Modules" }: SidebarProps) {
  const isLight = theme === "light";

  return (
    <aside className={classNames("hidden w-72 shrink-0 border-r px-3 py-4 lg:block", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
      <p className={classNames("px-2 text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>{title}</p>
      <div className="mt-4 space-y-1">
{items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => onSectionChange(item.id)}
            className={classNames(
              "w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition",
              item.id === activeSection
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
      </div>
    </aside>
  );
}
