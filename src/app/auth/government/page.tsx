"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/features/auth/useAuth";

export default function GovernmentLogin() {
  const router = useRouter();
  const { signIn, selectRole, isAuthenticated, isHydrated, role } = useAuth();
  const [org, setOrg] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    selectRole("government");
  }, [selectRole]);

  useEffect(() => {
    if (!isHydrated || !isAuthenticated) {
      return;
    }

    const redirectTo = role === "driver" ? "/driver" : "/government";
    if (process.env.NODE_ENV !== "production") {
      console.info("[DriveSmart route] government auth redirect", { role, redirectTo });
    }
    router.replace(redirectTo);
  }, [isAuthenticated, isHydrated, role, router]);

  if (!isHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#071124] p-6 text-white">
        <div className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-sm backdrop-blur">Preparing secure sign-in...</div>
      </main>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await signIn("government");
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#071124] p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
        <h1 className="text-xl font-bold">Government Control Center — Login</h1>
        <p className="text-sm text-slate-500">Organization access for public safety and traffic operations</p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <label className="block">
            <span className="text-xs text-slate-600">Organization / Department</span>
            <input value={org} onChange={(e) => setOrg(e.target.value)} required placeholder="e.g., National Transport Authority" className="mt-1 w-full rounded border px-3 py-2 text-sm" />
          </label>
          <label className="block">
            <span className="text-xs text-slate-600">Username</span>
            <input value={username} onChange={(e) => setUsername(e.target.value)} required placeholder="admin" className="mt-1 w-full rounded border px-3 py-2 text-sm" />
          </label>
          <label className="block">
            <span className="text-xs text-slate-600">Password</span>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required placeholder="••••••••" className="mt-1 w-full rounded border px-3 py-2 text-sm" />
          </label>

          <button type="submit" className="w-full rounded bg-[#0F2B5B] py-2 text-white" disabled={loading}>
            {loading ? "Signing in…" : "Sign in as Government"}
          </button>
        </form>

        <div className="mt-4 text-xs text-slate-500">This is a simulated auth flow for demo purposes.</div>
      </div>
    </main>
  );
}
