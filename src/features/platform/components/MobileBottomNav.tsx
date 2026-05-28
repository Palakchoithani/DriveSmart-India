"use client";

import Link from "next/link";
import { AppSection, ThemeMode } from "../types";
import { classNames } from "../utils";


type MobileBottomNavProps = {
  activeSection: AppSection;
  onSectionChange: (section: AppSection) => void;
  theme: ThemeMode;
};

const quickItems: Array<{ id: AppSection; label: string; href: string }> = [
  { id: "driver", label: "Home", href: "/driver" },
  { id: "government", label: "Gov", href: "/government" },
  { id: "fleet", label: "Fleet", href: "/government/fleet-monitoring" },
  { id: "prevention", label: "AI", href: "/government/ai-prevention-engine" },
  { id: "emergency", label: "SOS", href: "/government/emergency-operations" },
];

export default function MobileBottomNav({ activeSection, onSectionChange, theme }: MobileBottomNavProps) {
  const isLight = theme === "light";

  return (
    <nav className={classNames("fixed bottom-0 left-0 right-0 z-40 border-t px-2 py-2 lg:hidden", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
      <div className="grid grid-cols-5 gap-1">
{quickItems.map((item) => (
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
              "rounded-lg px-2 py-2 text-[11px] font-semibold",
              activeSection === item.id
                ? isLight
                  ? "bg-[#EFF6FF] text-[#0F2B5B]"
                  : "bg-slate-200 text-slate-900"
                : isLight
                  ? "text-[#6B7280]"
                  : "text-slate-300"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
