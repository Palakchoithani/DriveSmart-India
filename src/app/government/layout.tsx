"use client";

import React, { useEffect } from "react";
import useAuth from "@/features/auth/useAuth";
import { useRouter } from "next/navigation";
import GovernmentShell from "@/features/platform/government/GovernmentShell";
import { DemoProvider } from "@/features/platform/providers/DemoProvider";
import { GovernmentUIProvider } from "@/features/platform/government/GovernmentUIContext";

export default function GovernmentLayout({ children }: { children: React.ReactNode }) {
  const { role, isAuthenticated, isHydrated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (!isAuthenticated || role !== "government") {
      if (process.env.NODE_ENV !== "production") {
        console.info("[DriveSmart route] government layout rejected session", {
          isAuthenticated,
          role,
        });
      }
      router.replace("/");
    }
  }, [isAuthenticated, isHydrated, role, router]);

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-slate-600">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm shadow-sm">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
          Restoring government session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated || role !== "government") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-slate-600">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm shadow-sm">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
          Redirecting to sign in...
        </div>
      </div>
    );
  }

  return (
    <DemoProvider>
      <GovernmentUIProvider>
        <GovernmentShell>{children}</GovernmentShell>
      </GovernmentUIProvider>
    </DemoProvider>
  );
}
