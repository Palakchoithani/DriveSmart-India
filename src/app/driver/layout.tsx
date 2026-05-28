"use client";

import React, { useEffect } from "react";
import useAuth from "@/features/auth/useAuth";
import { useRouter } from "next/navigation";
import AiAssistant from "@/components/AiAssistant";

export default function DriverLayout({ children }: { children: React.ReactNode }) {
  const { role, isAuthenticated, isHydrated, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (!isAuthenticated || role !== "driver") {
      if (process.env.NODE_ENV !== "production") {
        console.info("[DriveSmart route] driver layout rejected session", {
          isAuthenticated,
          role,
        });
      }
      router.replace("/");
    }
  }, [isAuthenticated, isHydrated, role, router]);

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-slate-600">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm shadow-sm">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
          Restoring driver session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated || role !== "driver") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-slate-600">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm shadow-sm">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
          Redirecting to sign in...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="flex items-center justify-between px-4 py-3 border-b">
        <div>
          <h4 className="text-lg font-semibold">AI-Powered Smart Driving Companion</h4>
          <p className="text-xs text-slate-500">Personal driver assistant</p>
        </div>
        <div>
          <button onClick={signOut} className="rounded bg-red-600 px-3 py-1 text-white text-sm">Sign out</button>
        </div>
      </header>
      <main className="p-4">{children}</main>
      {/* Driver-only floating AI assistant */}
      <AiAssistant />
    </div>
  );
}
