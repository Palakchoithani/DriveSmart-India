"use client";

import { NotificationItem, ThemeMode } from "../types";
import { classNames } from "../utils";

type NotificationListProps = {
  items: NotificationItem[];
  theme: ThemeMode;
  onMarkAllRead: () => void;
  onToggleRead: (id: string) => void;
};

export default function NotificationList({ items, theme, onMarkAllRead, onToggleRead }: NotificationListProps) {
  const isLight = theme === "light";

  const toneClasses: Record<NotificationItem["type"], string> = {
    info: isLight ? "bg-[#EFF6FF] text-[#0F2B5B]" : "bg-slate-700 text-slate-100",
    warning: isLight ? "bg-[#FEF3C7] text-[#D97706]" : "bg-amber-200 text-amber-900",
    critical: isLight ? "bg-[#FEF2F2] text-[#DC2626]" : "bg-rose-200 text-rose-900",
    success: isLight ? "bg-[#ECFDF5] text-[#22C55E]" : "bg-emerald-200 text-emerald-900",
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Recent activity and alerts</p>
        <button
          onClick={onMarkAllRead}
          className={classNames("rounded-lg border px-3 py-1.5 text-xs font-semibold", isLight ? "border-[#E5E7EB] text-[#0B1324]" : "border-slate-700 text-slate-200")}
        >
          Mark all read
        </button>
      </div>

      {items.length === 0 ? (
        <div className={classNames("rounded-xl border p-4 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
          No notifications right now. You are fully up to date.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <article key={item.id} className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-800")}>
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className={classNames("inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold", toneClasses[item.type])}>{item.type}</span>
                  <h4 className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{item.title}</h4>
                  <p className={classNames("text-sm leading-6", isLight ? "text-[#6B7280]" : "text-slate-300")}>{item.body}</p>
                  <p className={classNames("text-xs", isLight ? "text-[#9CA3AF]" : "text-slate-400")}>{item.timestamp}</p>
                </div>
                <button
                  onClick={() => onToggleRead(item.id)}
                  className={classNames("rounded-lg border px-2 py-1 text-[11px] font-semibold", isLight ? "border-[#E5E7EB] text-[#0B1324]" : "border-slate-600 text-slate-200")}
                >
                  {item.read ? "Unread" : "Read"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
