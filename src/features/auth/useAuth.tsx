"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

export type Role = "government" | "driver";

type AuthContextValue = {
  role: Role | null;
  token: string | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  selectRole: (nextRole: Role) => void;
  signIn: (newRole: Role) => Promise<void>;
  signOut: () => void;
};

const STORAGE_KEY_ROLE = "ds_role";
const STORAGE_KEY_TOKEN = "ds_token";

const AuthContext = createContext<AuthContextValue | null>(null);
const authListeners = new Set<() => void>();

function debugAuth(message: string, payload?: Record<string, unknown>) {
  if (process.env.NODE_ENV !== "production") {
    console.info(`[DriveSmart auth] ${message}`, payload ?? {});
  }
}

function readStorageValue(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorageValue(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore storage failures in restricted environments
  }
}

function clearStorageValue(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore storage failures in restricted environments
  }
}

function getStoredRole(): Role | null {
  const storedRole = readStorageValue(STORAGE_KEY_ROLE);
  return storedRole === "driver" || storedRole === "government" ? storedRole : null;
}

function getStoredToken(): string | null {
  return readStorageValue(STORAGE_KEY_TOKEN);
}

function emitAuthChange() {
  authListeners.forEach((listener) => listener());
}

function subscribeAuth(listener: () => void) {
  authListeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    authListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function serializeAuthSnapshot(role: Role | null, token: string | null, isHydrated: boolean) {
  return `${isHydrated ? "1" : "0"}|${role ?? ""}|${token ?? ""}`;
}

function getAuthSnapshot() {
  return serializeAuthSnapshot(getStoredRole(), getStoredToken(), true);
}

function getServerAuthSnapshot() {
  return serializeAuthSnapshot(null, null, false);
}

function getDashboardPath(nextRole: Role) {
  return nextRole === "government" ? "/government" : "/driver";
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(subscribeAuth, getAuthSnapshot, getServerAuthSnapshot);
  const router = useRouter();

  const [isHydrated, rolePart, tokenPart] = snapshot.split("|");
  const role = rolePart === "driver" || rolePart === "government" ? rolePart : null;
  const token = tokenPart || null;

  const selectRole = useCallback((nextRole: Role) => {
    writeStorageValue(STORAGE_KEY_ROLE, nextRole);
    emitAuthChange();
    debugAuth("role selected", { role: nextRole });
  }, []);

  const signIn = useCallback(
    async (newRole: Role) => {
      selectRole(newRole);
      debugAuth("sign in started", { role: newRole });

      await new Promise((resolve) => setTimeout(resolve, 700));

      const fakeToken = `${newRole}-token-${Date.now()}`;
      writeStorageValue(STORAGE_KEY_ROLE, newRole);
      writeStorageValue(STORAGE_KEY_TOKEN, fakeToken);
      emitAuthChange();
      debugAuth("sign in completed", { role: newRole, redirectTo: getDashboardPath(newRole) });
      router.replace(getDashboardPath(newRole));
    },
    [router, selectRole]
  );

  const signOut = useCallback(() => {
    clearStorageValue(STORAGE_KEY_ROLE);
    clearStorageValue(STORAGE_KEY_TOKEN);
    emitAuthChange();
    debugAuth("signed out");
    router.replace("/");
  }, [router]);

  const value = useMemo<AuthContextValue>(
    () => ({
      role,
      token,
      isAuthenticated: isHydrated === "1" && !!role && !!token,
      isHydrated: isHydrated === "1",
      selectRole,
      signIn,
      signOut,
    }),
    [isHydrated, role, selectRole, signIn, signOut, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
