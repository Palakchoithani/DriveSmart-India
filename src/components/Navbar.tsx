"use client";

import { useState } from "react";
import { Shield, Menu, X, ArrowRight, LogOut, LayoutDashboard, FileText } from "lucide-react";

interface NavbarProps {
  user: string | null;
  onOpenAuth: () => void;
  onOpenDemo: () => void;
  onLogout: () => void;
  isDashboardMode: boolean;
  setIsDashboardMode: (val: boolean) => void;
}

export default function Navbar({
  user,
  onOpenAuth,
  onOpenDemo,
  onLogout,
  isDashboardMode,
  setIsDashboardMode,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (isDashboardMode) {
      setIsDashboardMode(false);
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="w-full z-40 bg-slate-950 border-b border-white/5 sticky top-0">
      {/* Top Compliance Bar */}
      <div className="w-full bg-slate-900 text-slate-300 text-[10px] py-1.5 px-4 text-center font-bold tracking-wider uppercase border-b border-white/5 select-none">
        IRDAI Compliant • MoRTH Recognised • ISO 27001 • SOC 2 Type II Certified
      </div>

      {/* Main Navbar */}
      <div className="w-full bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 transition-transform group-hover:scale-105 shadow-sm shadow-cyan-500/10">
              <Shield className="w-5 h-5 fill-cyan-400/20" />
            </div>
            <span className="font-extrabold text-white text-lg tracking-tight">
              DriveSmart <span className="text-cyan-400 font-semibold">INDIA</span>
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            <button onClick={() => scrollToSection("hero")} className="text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">
              Product
            </button>
            <button onClick={() => scrollToSection("drivescore")} className="text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">
              DriveScore
            </button>
            <button onClick={() => scrollToSection("fleet")} className="text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">
              Fleet
            </button>
            <button onClick={() => scrollToSection("insurance")} className="text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">
              Insurance
            </button>
            <button onClick={() => scrollToSection("analytics")} className="text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">
              Analytics
            </button>
            <button onClick={() => scrollToSection("pricing")} className="text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">
              Pricing
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3 bg-slate-900 border border-white/5 rounded-full pl-3.5 pr-1.5 py-1">
                <span className="text-xs font-bold text-slate-400">Admin: <span className="font-semibold text-white">{user}</span></span>
                <button
                  onClick={() => setIsDashboardMode(!isDashboardMode)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all ${
                    isDashboardMode
                      ? "bg-slate-800 border border-white/5 text-white hover:bg-slate-700"
                      : "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 hover:bg-cyan-400"
                  }`}
                >
                  {isDashboardMode ? (
                    <><FileText className="w-3.5 h-3.5" /> View Landing</>
                  ) : (
                    <><LayoutDashboard className="w-3.5 h-3.5" /> Cockpit Panel</>
                  )}
                </button>
                <button 
                  onClick={onLogout} 
                  title="Sign Out" 
                  className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-850 rounded-full transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={onOpenAuth} 
                  className="text-sm font-bold text-slate-400 hover:text-cyan-400 cursor-pointer transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={onOpenDemo}
                  className="flex items-center gap-1.5 py-2.5 px-5 bg-white hover:bg-slate-100 text-slate-950 text-xs font-bold rounded-xl shadow-lg cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  Request Demo <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full bg-slate-950 border-b border-white/5 px-6 py-5 flex flex-col gap-4 animate-fade-in text-slate-350">
          <button onClick={() => scrollToSection("hero")} className="text-left py-2 font-semibold text-slate-300 hover:text-cyan-400 transition-colors">
            Product
          </button>
          <button onClick={() => scrollToSection("drivescore")} className="text-left py-2 font-semibold text-slate-300 hover:text-cyan-400 transition-colors">
            DriveScore
          </button>
          <button onClick={() => scrollToSection("fleet")} className="text-left py-2 font-semibold text-slate-300 hover:text-cyan-400 transition-colors">
            Fleet
          </button>
          <button onClick={() => scrollToSection("insurance")} className="text-left py-2 font-semibold text-slate-300 hover:text-cyan-400 transition-colors">
            Insurance
          </button>
          <button onClick={() => scrollToSection("analytics")} className="text-left py-2 font-semibold text-slate-300 hover:text-cyan-400 transition-colors">
            Analytics
          </button>
          <button onClick={() => scrollToSection("pricing")} className="text-left py-2 font-semibold text-slate-300 hover:text-cyan-400 transition-colors">
            Pricing
          </button>
          
          <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
            {user ? (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-500 px-2">Logged in as {user}</span>
                <button
                  onClick={() => {
                    setIsDashboardMode(!isDashboardMode);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-cyan-500 text-slate-950 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  {isDashboardMode ? "Show Landing Page" : "Open Admin Cockpit"}
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 border border-white/5 text-red-400 hover:bg-red-950/20 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => {
                    onOpenAuth();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 border border-white/5 text-slate-300 hover:bg-slate-900 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    onOpenDemo();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 bg-white text-slate-950 rounded-xl text-sm font-semibold cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Request Demo <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
