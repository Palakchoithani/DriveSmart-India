"use client";

import { SettingsData, ThemeMode } from "../types";
import { classNames } from "../utils";

type SettingsViewProps = {
  theme: ThemeMode;
  settings: SettingsData;
  onChange: (next: SettingsData) => void;
};

function ToggleRow({
  label,
  description,
  checked,
  onChange,
  theme,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  theme: ThemeMode;
}) {
  const isLight = theme === "light";

  return (
    <label className={classNames("flex items-center justify-between gap-3 rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
      <div>
        <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{label}</p>
        <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>{description}</p>
      </div>
      <span
        className={classNames(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition",
          checked ? "bg-[#0F2B5B]" : isLight ? "bg-[#D1D5DB]" : "bg-slate-700"
        )}
        onClick={() => onChange(!checked)}
      >
        <span
          className={classNames(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white transition",
            checked ? "left-[22px]" : "left-0.5"
          )}
        />
      </span>
    </label>
  );
}

export default function SettingsView({ theme, settings, onChange }: SettingsViewProps) {
  const isLight = theme === "light";

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Platform settings</p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Control alerts, reports, and default behavior.</h1>
      </div>

      <div className="grid gap-3">
        <ToggleRow
          label="Safety alerts"
          description="Receive immediate warning notifications for high-risk events."
          checked={settings.alertsEnabled}
          onChange={(value) => onChange({ ...settings, alertsEnabled: value })}
          theme={theme}
        />
        <ToggleRow
          label="Weekly reports"
          description="Generate Monday summaries for driver and route performance."
          checked={settings.weeklyReport}
          onChange={(value) => onChange({ ...settings, weeklyReport: value })}
          theme={theme}
        />
        <ToggleRow
          label="AI voice guidance"
          description="Play route and compliance prompts through voice mode."
          checked={settings.aiVoice}
          onChange={(value) => onChange({ ...settings, aiVoice: value })}
          theme={theme}
        />
        <ToggleRow
          label="Compact dashboard density"
          description="Reduce spacing and increase data density in dashboard widgets."
          checked={settings.compactDensity}
          onChange={(value) => onChange({ ...settings, compactDensity: value })}
          theme={theme}
        />
      </div>

      <article className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
        <label className="space-y-1 block">
          <span className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Default compliance state</span>
          <select
            value={settings.defaultState}
            onChange={(event) => onChange({ ...settings, defaultState: event.target.value })}
            className={classNames("mt-2 w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
          >
            <option>Maharashtra</option>
            <option>Karnataka</option>
            <option>Delhi NCR</option>
            <option>Tamil Nadu</option>
          </select>
        </label>
      </article>
    </section>
  );
}
