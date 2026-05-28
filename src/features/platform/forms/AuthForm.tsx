"use client";

import { FormEvent, useMemo, useState } from "react";
import { validateEmail } from "../utils";
import { ThemeMode } from "../types";
import { classNames } from "../utils";

type AuthFormProps = {
  theme: ThemeMode;
  onSuccess: (userName: string) => void;
};

export default function AuthForm({ theme, onSuccess }: AuthFormProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isLight = theme === "light";

  const canSubmit = useMemo(() => {
    if (!validateEmail(email) || password.length < 6) {
      return false;
    }

    if (mode === "signup") {
      return fullName.trim().length >= 3 && password === confirmPassword;
    }

    return true;
  }, [mode, fullName, email, password, confirmPassword]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Please enter a valid work email.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setLoading(false);

    const nameFromEmail = email.split("@")[0].replace(/[._-]/g, " ");
    const normalizedName = mode === "signup" ? fullName : nameFromEmail;
    onSuccess(normalizedName.trim());
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={classNames(
            "rounded-lg px-3 py-2 text-sm font-semibold",
            mode === "login"
              ? isLight
                ? "bg-[#EFF6FF] text-[#0F2B5B]"
                : "bg-slate-700 text-slate-100"
              : isLight
                ? "text-[#6B7280]"
                : "text-slate-300"
          )}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={classNames(
            "rounded-lg px-3 py-2 text-sm font-semibold",
            mode === "signup"
              ? isLight
                ? "bg-[#EFF6FF] text-[#0F2B5B]"
                : "bg-slate-700 text-slate-100"
              : isLight
                ? "text-[#6B7280]"
                : "text-slate-300"
          )}
        >
          Signup
        </button>
      </div>

      {mode === "signup" ? (
        <label className="block space-y-1">
          <span className={classNames("text-sm font-medium", isLight ? "text-[#0B1324]" : "text-slate-100")}>Full name</span>
          <input
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")}
            placeholder="Aditi Khurana"
          />
        </label>
      ) : null}

      <label className="block space-y-1">
        <span className={classNames("text-sm font-medium", isLight ? "text-[#0B1324]" : "text-slate-100")}>Work email</span>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")}
          placeholder="ops@fleetcompany.in"
        />
      </label>

      <label className="block space-y-1">
        <span className={classNames("text-sm font-medium", isLight ? "text-[#0B1324]" : "text-slate-100")}>Password</span>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")}
          placeholder="••••••••"
        />
      </label>

      {mode === "signup" ? (
        <label className="block space-y-1">
          <span className={classNames("text-sm font-medium", isLight ? "text-[#0B1324]" : "text-slate-100")}>Confirm password</span>
          <input
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className={classNames("w-full rounded-xl border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-900 text-slate-100")}
            placeholder="••••••••"
          />
        </label>
      ) : null}

      {error ? <p className="text-sm text-[#DC2626]">{error}</p> : null}

      <button
        type="submit"
        disabled={!canSubmit || loading}
        className={classNames(
          "w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition",
          !canSubmit || loading
            ? "cursor-not-allowed bg-slate-400"
            : isLight
              ? "bg-[#071B3B] hover:bg-[#0F2B5B]"
              : "bg-slate-100 text-slate-900 hover:bg-white"
        )}
      >
        {loading ? "Validating..." : mode === "login" ? "Login to dashboard" : "Create account"}
      </button>
    </form>
  );
}
