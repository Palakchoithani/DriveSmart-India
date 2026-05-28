"use client";

import { FormEvent, useState } from "react";
import { ThemeMode } from "../types";
import { classNames, validateEmail } from "../utils";

type DemoRequestFormProps = {
  theme: ThemeMode;
  onSubmitted: () => void;
};

export default function DemoRequestForm({ theme, onSubmitted }: DemoRequestFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [fleetSize, setFleetSize] = useState("10-50");
  const [goal, setGoal] = useState("Reduce challans and improve driver safety score");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isLight = theme === "light";

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter a valid name.");
      return;
    }

    if (company.trim().length < 2) {
      setError("Please enter your company name.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid work email.");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 850));
    setLoading(false);
    onSubmitted();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1">
          <span className={classNames("text-sm font-medium", isLight ? "text-[#0B1324]" : "text-slate-100")}>Name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")} placeholder="Rohan Verma" />
        </label>
        <label className="space-y-1">
          <span className={classNames("text-sm font-medium", isLight ? "text-[#0B1324]" : "text-slate-100")}>Company</span>
          <input value={company} onChange={(event) => setCompany(event.target.value)} className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")} placeholder="SwiftFleet Logistics" />
        </label>
      </div>

      <label className="space-y-1 block">
        <span className={classNames("text-sm font-medium", isLight ? "text-[#0B1324]" : "text-slate-100")}>Work email</span>
        <input value={email} onChange={(event) => setEmail(event.target.value)} className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")} placeholder="ops@swiftfleet.in" />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1">
          <span className={classNames("text-sm font-medium", isLight ? "text-[#0B1324]" : "text-slate-100")}>Fleet size</span>
          <select value={fleetSize} onChange={(event) => setFleetSize(event.target.value)} className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")}>
            <option>1-10</option>
            <option>10-50</option>
            <option>50-200</option>
            <option>200+</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className={classNames("text-sm font-medium", isLight ? "text-[#0B1324]" : "text-slate-100")}>Primary goal</span>
          <select value={goal} onChange={(event) => setGoal(event.target.value)} className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")}>
            <option>Reduce challans and improve driver safety score</option>
            <option>Insurance risk analytics and underwriting visibility</option>
            <option>State-wise travel compliance for interstate routes</option>
            <option>Reward-led behavior change for drivers</option>
          </select>
        </label>
      </div>

      {error ? <p className="text-sm text-[#DC2626]">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className={classNames("w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition", loading ? "cursor-not-allowed bg-slate-400" : isLight ? "bg-[#071B3B] hover:bg-[#0F2B5B]" : "bg-slate-100 text-slate-900 hover:bg-white")}
      >
        {loading ? "Submitting request..." : "Submit demo request"}
      </button>
    </form>
  );
}
