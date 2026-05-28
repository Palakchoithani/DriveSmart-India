"use client";

import { Award, Compass, RefreshCw, AlertTriangle, Star, CheckCircle } from "lucide-react";

export default function MobileAppShowcase() {
  const bulletPoints = [
    "Live DriveScore updated after every trip",
    "State-crossing alerts with instant law summaries",
    "Document expiry reminders 30 days in advance",
    "Insurance discount tracker and eligibility status"
  ];

  return (
    <section className="w-full py-24 px-6 bg-white font-sans border-t border-navy-100/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Copywriting */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex px-3 py-1 bg-brand-blue-50 border border-brand-blue-100 text-brand-blue-700 text-xs font-bold rounded-full">
            MOBILE APP
          </div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight">
            DriveSmart India — Built for Every Indian Road
          </h2>
          
          <p className="text-sm text-navy-500 font-semibold leading-relaxed max-w-xl">
            Available on Android and iOS. Supports 11 regional languages. Works offline on any Indian highway. Designed for individual drivers and fleet operators alike.
          </p>

          <div className="space-y-4">
            {bulletPoints.map((point, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-lg bg-navy-900 flex items-center justify-center text-white">
                  <CheckCircle className="w-3.5 h-3.5 fill-brand-blue-500 stroke-brand-blue-500" />
                </div>
                <span className="text-sm font-semibold text-navy-700 leading-tight">
                  {point}
                </span>
              </div>
            ))}
          </div>

          {/* Download Badges */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
            
            {/* Google Play */}
            <a 
              href="#" 
              onClick={(e) => e.preventDefault()} 
              className="flex items-center gap-2.5 bg-navy-950 text-white px-5 py-3 rounded-2xl border border-white/10 hover:bg-navy-900 transition-colors shrink-0"
            >
              <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24">
                <path d="M5 3.25C4.24 3.25 3.5 3.99 3.5 4.75V19.25C3.5 20.01 4.24 20.75 5 20.75H19C19.76 20.75 20.5 20.01 20.5 19.25V4.75C20.5 3.99 19.76 3.25 19 3.25H5ZM5.5 5.5H18.5V18.5H5.5V5.5Z" />
              </svg>
              <div className="text-left leading-none">
                <p className="text-[9px] text-navy-400 font-bold uppercase">Get it on</p>
                <h5 className="text-sm font-extrabold tracking-tight mt-0.5">Google Play</h5>
              </div>
            </a>

            {/* App Store */}
            <a 
              href="#" 
              onClick={(e) => e.preventDefault()} 
              className="flex items-center gap-2.5 bg-navy-950 text-white px-5 py-3 rounded-2xl border border-white/10 hover:bg-navy-900 transition-colors shrink-0"
            >
              <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              <div className="text-left leading-none">
                <p className="text-[9px] text-navy-400 font-bold uppercase">Download on the</p>
                <h5 className="text-sm font-extrabold tracking-tight mt-0.5">App Store</h5>
              </div>
            </a>

          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 pt-2">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current stroke-none" />
              ))}
            </div>
            <span className="text-xs font-bold text-navy-600">
              4.6 / 5 — 12,000+ ratings on Play Store
            </span>
          </div>
        </div>

        {/* Right Column: High Fidelity CSS Mobile mockup */}
        <div className="lg:col-span-5 relative flex justify-center">
          
          {/* Floating Saving Pill on mockup */}
          <div className="absolute top-28 -right-4 z-20 bg-white/95 border border-navy-100/60 p-4.5 rounded-2xl shadow-xl flex items-center gap-3 animate-float max-w-[180px]">
            <div className="w-9 h-9 rounded-xl bg-mint-50 flex items-center justify-center text-mint-600 shrink-0">
              <Award className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-[9px] uppercase font-bold text-navy-400 tracking-wider">This Renewal</p>
              <h4 className="text-base font-bold text-mint-600 leading-tight">₹4,200</h4>
              <p className="text-[8px] text-navy-500 leading-none">saved on premium</p>
            </div>
          </div>

          {/* Phone body layout */}
          <div className="w-[270px] h-[550px] bg-navy-950 border-8 border-navy-900 rounded-[44px] shadow-2xl relative overflow-hidden flex flex-col justify-between font-sans text-white p-3.5">
            {/* Speaker notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-navy-900 rounded-b-2xl z-20 flex justify-center items-center">
              <span className="w-10 h-1 bg-navy-950 rounded-full"></span>
            </div>

            {/* Inner Dashboard */}
            <div className="flex-1 flex flex-col justify-between pt-8 space-y-4">
              
              {/* User Greeting Header */}
              <div className="flex justify-between items-center px-2">
                <div>
                  <p className="text-[10px] text-navy-400 leading-none">Welcome back</p>
                  <h4 className="text-sm font-bold text-white mt-1">Rajan Mehta</h4>
                </div>
                <div className="w-7 h-7 rounded-full bg-brand-blue-600 flex items-center justify-center font-bold text-[10px]">
                  R
                </div>
              </div>

              {/* Circle score chart inside phone */}
              <div className="bg-navy-900/50 border border-white/5 p-4 rounded-3xl flex flex-col items-center justify-center space-y-3">
                <p className="text-[8px] text-navy-400 font-bold uppercase tracking-wider">Your DriveScore™</p>
                <div className="relative w-28 h-28 flex items-center justify-center">
                  {/* Gauge */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="56" cy="56" r="42" fill="transparent" stroke="#1e293b" strokeWidth="6" />
                    <circle cx="56" cy="56" r="42" fill="transparent" stroke="#10b981" strokeWidth="6" strokeDasharray={2 * Math.PI * 42} strokeDashoffset={2 * Math.PI * 42 * (1 - 0.87)} strokeLinecap="round" />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-2xl font-black">87</span>
                    <span className="text-[8px] text-navy-400 font-semibold leading-none">+3 this week</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 bg-mint-500/10 border border-mint-500/20 text-mint-500 text-[9px] font-bold rounded">
                  Insurance Eligible Discount
                </span>
              </div>

              {/* Live Road alerts notifications block inside phone */}
              <div className="space-y-2 flex-1 flex flex-col justify-end">
                
                {/* Warning 1: Entering Rajasthan */}
                <div className="p-3 bg-white text-navy-900 rounded-2xl shadow-md border border-brand-blue-100 flex items-start gap-2.5">
                  <div className="p-1.5 bg-brand-blue-50 text-brand-blue-600 rounded-lg shrink-0">
                    <Compass className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="text-[10px] font-bold text-navy-950 flex items-center gap-1.5">
                      Entering Rajasthan <span className="w-1.5 h-1.5 bg-brand-blue-500 rounded-full animate-ping"></span>
                    </h5>
                    <p className="text-[9px] text-navy-500 leading-snug font-medium">Speed limit: 80 km/h on NH. High density cattle crossings reported ahead.</p>
                  </div>
                </div>

                {/* Warning 2: PUC Expiring */}
                <div className="p-3 bg-white text-navy-900 rounded-2xl shadow-md border border-danger-100 flex items-start gap-2.5">
                  <div className="p-1.5 bg-danger-50 text-danger-500 rounded-lg shrink-0">
                    <AlertTriangle className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="text-[10px] font-bold text-danger-700">PUC expiring in 18 days</h5>
                    <p className="text-[9px] text-navy-500 leading-snug font-medium">Renew to avoid ₹10,000 challan inside MH boundary checkpoints.</p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
