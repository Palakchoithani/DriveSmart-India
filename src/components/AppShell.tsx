"use client";

import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import useAuth, { AuthProvider } from "@/features/auth/useAuth";

type AppShellProps = {
  children: React.ReactNode;
};

type AppShellState = {
  hasError: boolean;
};

function ErrorFallback({ onRetry }: { onRetry: () => void }) {
  const { role, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/30 backdrop-blur">
        <div className="flex items-center gap-3 text-amber-300">
          <AlertTriangle className="h-6 w-6" />
          <span className="text-sm font-semibold uppercase tracking-[0.3em]">Dashboard error</span>
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">The dashboard hit an unexpected error.</h1>
          <p className="text-sm leading-6 text-white/70">
            Your session is still preserved in local storage. The app will not drop you back to role selection unless you explicitly sign out.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/70">
          <p>Session status: {isAuthenticated ? "active" : "inactive"}</p>
          <p>Selected role: {role ?? "none"}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            <RotateCcw className="h-4 w-4" />
            Retry
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Reload app
          </button>
        </div>
      </div>
    </div>
  );
}

class AppErrorBoundary extends React.Component<AppShellProps, AppShellState> {
  constructor(props: AppShellProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[DriveSmart app] unhandled render error", error, errorInfo);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  override render() {
    if (this.state.hasError) {
      return <ErrorFallback onRetry={this.handleRetry} />;
    }

    return this.props.children;
  }
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <AuthProvider>
      <AppErrorBoundary>{children}</AppErrorBoundary>
    </AuthProvider>
  );
}
