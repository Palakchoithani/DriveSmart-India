"use client";

import { useState } from "react";
import { X, ShieldCheck, Mail, Lock, User, ArrowRight } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      setLoading(false);
      if (tab === "signin") {
        if (email.includes("@")) {
          const userName = email.split("@")[0];
          const capitalized = userName.charAt(0).toUpperCase() + userName.slice(1);
          onLoginSuccess(capitalized);
          onClose();
        } else {
          setError("Please enter a valid email address.");
        }
      } else {
        if (name && email.includes("@") && password.length >= 6) {
          onLoginSuccess(name);
          onClose();
        } else {
          setError("Please fill out all fields. Password must be 6+ characters.");
        }
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/40 backdrop-blur-md transition-opacity">
      <div 
        className="w-full max-w-md bg-white border border-navy-100 rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 transform scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner */}
        <div className="bg-navy-900 px-8 py-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-navy-400 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-brand-blue-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">DriveSmart <span className="text-brand-blue-500 font-medium">Console</span></span>
          </div>
          <p className="text-xs text-navy-300">Compliance & Premium Control Centre</p>
        </div>

        {/* Tab Toggle */}
        <div className="flex border-b border-navy-100">
          <button
            onClick={() => { setTab("signin"); setError(""); }}
            className={`flex-1 py-3.5 text-center text-sm font-semibold cursor-pointer border-b-2 transition-all duration-200 ${
              tab === "signin" 
                ? "border-brand-blue-600 text-brand-blue-700 font-bold" 
                : "border-transparent text-navy-500 hover:text-navy-800"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setTab("signup"); setError(""); }}
            className={`flex-1 py-3.5 text-center text-sm font-semibold cursor-pointer border-b-2 transition-all duration-200 ${
              tab === "signup" 
                ? "border-brand-blue-600 text-brand-blue-700 font-bold" 
                : "border-transparent text-navy-500 hover:text-navy-800"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Content */}
        <div className="p-8">
          {error && (
            <div className="p-3 mb-4 bg-danger-50 border border-danger-100 text-danger-700 rounded-xl text-xs font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === "signup" && (
              <div>
                <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 w-4 h-4 text-navy-400" />
                  <input
                    type="text"
                    required
                    placeholder="Rajan Mehta"
                    className="w-full pl-11 pr-4 py-3 bg-navy-50 border border-navy-200 focus:border-brand-blue-500 focus:bg-white rounded-xl text-sm text-navy-900 placeholder-navy-400 outline-none transition-all duration-200"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-2">Work Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-4 h-4 text-navy-400" />
                <input
                  type="email"
                  required
                  placeholder="rajan@drivesmart.in"
                  className="w-full pl-11 pr-4 py-3 bg-navy-50 border border-navy-200 focus:border-brand-blue-500 focus:bg-white rounded-xl text-sm text-navy-900 placeholder-navy-400 outline-none transition-all duration-200"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-4 h-4 text-navy-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-navy-50 border border-navy-200 focus:border-brand-blue-500 focus:bg-white rounded-xl text-sm text-navy-900 placeholder-navy-400 outline-none transition-all duration-200"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {tab === "signin" && (
              <div className="text-right">
                <a href="#" className="text-xs font-semibold text-brand-blue-600 hover:underline">Forgot password?</a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 px-6 bg-brand-blue-600 hover:bg-brand-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-brand-blue-500/10 hover:shadow-brand-blue-500/20 transition-all duration-200 cursor-pointer"
            >
              {loading ? "Verifying..." : tab === "signin" ? "Sign In" : "Register Credentials"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Social Auth */}
          <div className="relative my-6 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-navy-100"></div>
            </div>
            <span className="relative px-3 bg-white text-xs font-semibold text-navy-400 uppercase tracking-wider">Or continue with</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              type="button" 
              onClick={() => { onLoginSuccess("Rajan M."); onClose(); }}
              className="flex items-center justify-center gap-2 py-2.5 border border-navy-200 hover:border-navy-400 rounded-xl bg-white text-sm text-navy-700 font-semibold cursor-pointer transition-all duration-200"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.81-.63-1.42-1.54-1.81-2.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              Google
            </button>
            <button 
              type="button" 
              onClick={() => { onLoginSuccess("Rajan M."); onClose(); }}
              className="flex items-center justify-center gap-2 py-2.5 border border-navy-200 hover:border-navy-400 rounded-xl bg-white text-sm text-navy-700 font-semibold cursor-pointer transition-all duration-200"
            >
              <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
              Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
