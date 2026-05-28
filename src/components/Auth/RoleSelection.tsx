"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/features/auth/useAuth";

export default function RoleSelection() {
  const router = useRouter();
  const { isAuthenticated, isHydrated, role, selectRole } = useAuth();

  useEffect(() => {
    if (!isHydrated || !isAuthenticated) {
      return;
    }

    const redirectTo = role === "government" ? "/government" : "/driver";
    if (process.env.NODE_ENV !== "production") {
      console.info("[DriveSmart route] role selection redirect", { role, redirectTo });
    }
    router.replace(redirectTo);
  }, [isAuthenticated, isHydrated, role, router]);

  if (!isHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#071124] to-[#0B1324] p-6 text-white">
        <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-white/70">Restoring your session...</div>
      </main>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#071124] to-[#0B1324] p-6">
      <div className="max-w-4xl w-full rounded-2xl bg-white/5 p-8 backdrop-blur-md border border-white/5">
        <h1 className="text-3xl font-bold text-white mb-2">DriveSmart — Choose your role</h1>
        <p className="text-sm text-white/70 mb-6">Select who you are to continue into the platform.</p>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/auth/government"
            onClick={() => selectRole("government")}
            className="group block rounded-xl border border-white/10 bg-white/6 p-6 transition hover:scale-[1.01]"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Government Control Center</h2>
                <p className="mt-2 text-sm text-white/70">National command center for road safety, hotspot monitoring and emergency ops.</p>
              </div>
              <div className="ml-4 rounded-full bg-[#0B1324] p-3 text-white/90">Gov</div>
            </div>
            <div className="mt-4 text-xs text-white/60">Enterprise access · Organization credentials · Analytics-first</div>
          </Link>

          <Link
            href="/auth/driver"
            onClick={() => selectRole("driver")}
            className="group block rounded-xl border border-white/10 bg-white/6 p-6 transition hover:scale-[1.01]"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Driver Safety App</h2>
                <p className="mt-2 text-sm text-white/70">Mobile-first driving companion with coaching, trips and SOS.</p>
              </div>
              <div className="ml-4 rounded-full bg-[#0B1324] p-3 text-white/90">Drv</div>
            </div>
            <div className="mt-4 text-xs text-white/60">Phone/OTP · Lightweight onboarding · Prevention-focused</div>
          </Link>
        </div>

        <p className="mt-6 text-xs text-white/50">Connected AI intelligence powers both interfaces while keeping data flows isolated.</p>
      </div>
    </main>
  );
}
