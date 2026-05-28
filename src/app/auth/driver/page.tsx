"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/features/auth/useAuth";

export default function DriverLogin() {
  const router = useRouter();
  const { signIn, selectRole, isAuthenticated, isHydrated, role } = useAuth();
  const [contact, setContact] = useState("");
  const [step, setStep] = useState<"enter" | "otp">("enter");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    selectRole("driver");
  }, [selectRole]);

  useEffect(() => {
    if (!isHydrated || !isAuthenticated) {
      return;
    }

    const redirectTo = role === "government" ? "/government" : "/driver";
    if (process.env.NODE_ENV !== "production") {
      console.info("[DriveSmart route] driver auth redirect", { role, redirectTo });
    }
    router.replace(redirectTo);
  }, [isAuthenticated, isHydrated, role, router]);

  if (!isHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#06B6D4] to-[#0EA5A9] p-6 text-white">
        <div className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-sm backdrop-blur">Preparing secure sign-in...</div>
      </main>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  const sendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 700));
    setStep("otp");
    setLoading(false);
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await signIn("driver");
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#06B6D4] to-[#0EA5A9] p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
        <h1 className="text-xl font-bold">Driver Safety App — Login</h1>
        <p className="text-sm text-slate-500">Sign in with phone or email to access your driving companion.</p>

        {step === "enter" ? (
          <form onSubmit={sendOtp} className="mt-4 space-y-3">
            <label className="block">
              <span className="text-xs text-slate-600">Phone or email</span>
              <input value={contact} onChange={(e) => setContact(e.target.value)} required placeholder="Enter phone or email" className="mt-1 w-full rounded border px-3 py-2 text-sm" />
            </label>
            <button type="submit" className="w-full rounded bg-[#0F2B5B] py-2 text-white" disabled={loading}>{loading ? "Sending OTP…" : "Send OTP"}</button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} className="mt-4 space-y-3">
            <label className="block">
              <span className="text-xs text-slate-600">Enter OTP</span>
              <input value={otp} onChange={(e) => setOtp(e.target.value)} required placeholder="123456" className="mt-1 w-full rounded border px-3 py-2 text-sm" />
            </label>
            <button type="submit" className="w-full rounded bg-[#0F2B5B] py-2 text-white" disabled={loading}>{loading ? "Verifying…" : "Verify & Sign in"}</button>
          </form>
        )}

        <div className="mt-4 text-xs text-slate-500">OTP flow is simulated. Use any code to continue.</div>
      </div>
    </main>
  );
}
