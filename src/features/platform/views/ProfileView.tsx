"use client";

import { ProfileData, ThemeMode } from "../types";
import { classNames, validateEmail } from "../utils";

type ProfileViewProps = {
  theme: ThemeMode;
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
  isAuthenticated: boolean;
};

export default function ProfileView({ theme, profile, onChange, isAuthenticated }: ProfileViewProps) {
  const isLight = theme === "light";

  if (!isAuthenticated) {
    return (
      <section className="space-y-6">
        <div className="space-y-2">
          <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Profile management</p>
          <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Sign in to manage your account and preferences.</h1>
        </div>
        <div className={classNames("rounded-xl border p-4 text-sm", isLight ? "border-[#E5E7EB] bg-white text-[#6B7280]" : "border-slate-700 bg-slate-900 text-slate-300")}>
          Authentication is required to access personal profile settings.
        </div>
      </section>
    );
  }

  const emailValid = validateEmail(profile.email);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Profile management</p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Account information and language preferences.</h1>
      </div>

      <article className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1">
            <span className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Full name</span>
            <input
              value={profile.fullName}
              onChange={(event) => onChange({ ...profile, fullName: event.target.value })}
              className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
            />
          </label>

          <label className="space-y-1">
            <span className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Email</span>
            <input
              value={profile.email}
              onChange={(event) => onChange({ ...profile, email: event.target.value })}
              className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
            />
            {!emailValid ? <span className="text-xs text-[#DC2626]">Enter a valid email format.</span> : null}
          </label>

          <label className="space-y-1">
            <span className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Phone</span>
            <input
              value={profile.phone}
              onChange={(event) => onChange({ ...profile, phone: event.target.value })}
              className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
            />
          </label>

          <label className="space-y-1">
            <span className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Company</span>
            <input
              value={profile.company}
              onChange={(event) => onChange({ ...profile, company: event.target.value })}
              className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
            />
          </label>

          <label className="space-y-1">
            <span className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Role</span>
            <input
              value={profile.role}
              onChange={(event) => onChange({ ...profile, role: event.target.value })}
              className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
            />
          </label>

          <label className="space-y-1">
            <span className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Preferred language</span>
            <select
              value={profile.preferredLanguage}
              onChange={(event) => onChange({ ...profile, preferredLanguage: event.target.value })}
              className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Marathi</option>
              <option>Tamil</option>
            </select>
          </label>
        </div>
      </article>
    </section>
  );
}
