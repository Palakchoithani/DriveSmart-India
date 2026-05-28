"use client";

import { Shield, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-navy-950 text-white pt-16 pb-12 border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-10">
        
        {/* Branding & Newsletter */}
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center gap-2 select-none">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-navy-950">
              <Shield className="w-5 h-5 fill-brand-blue-600 stroke-brand-blue-600" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">
              DriveSmart <span className="text-brand-blue-500 font-medium">INDIA</span>
            </span>
          </div>
          <p className="text-sm text-navy-300 max-w-sm leading-relaxed">
            Combining real-time compliance alerts, AI driver scoring, and insurance integrations to make Indian roads safer, smarter, and compliant.
          </p>
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-navy-400">Subscribe to updates</label>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 max-w-sm">
              <input
                type="email"
                placeholder="compliance@company.in"
                className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 focus:border-brand-blue-500 rounded-xl text-xs text-white placeholder-navy-500 outline-none transition-colors"
              />
              <button 
                type="submit" 
                className="p-2.5 bg-brand-blue-600 hover:bg-brand-blue-700 text-white rounded-xl cursor-pointer transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Links Column 1: Product */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-wider text-navy-400 mb-4">Product</h5>
          <ul className="space-y-3 text-sm text-navy-300 font-medium">
            <li><a href="#" className="hover:text-white transition-colors">DriveScore Engine</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Fleet Command Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors">State-crossing Alerts</a></li>
            <li><a href="#" className="hover:text-white transition-colors">API Integration</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pricing Plans</a></li>
          </ul>
        </div>

        {/* Links Column 2: Partners */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-wider text-navy-400 mb-4">Partnerships</h5>
          <ul className="space-y-3 text-sm text-navy-300 font-medium">
            <li><a href="#" className="hover:text-white transition-colors">ICICI Lombard</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Bajaj Allianz</a></li>
            <li><a href="#" className="hover:text-white transition-colors">HDFC ERGO</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Tata AIG</a></li>
            <li><a href="#" className="hover:text-white transition-colors">State RTOs</a></li>
          </ul>
        </div>

        {/* Links Column 3: Trust & Legal */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-wider text-navy-400 mb-4">Trust & Legal</h5>
          <ul className="space-y-3 text-sm text-navy-300 font-medium">
            <li><a href="#" className="hover:text-white transition-colors">IRDAI Guidelines</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">ISO 27001 Info</a></li>
            <li><a href="#" className="hover:text-white transition-colors">GDPR & DPD compliance</a></li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="text-xs text-navy-400">
          © {new Date().getFullYear()} DriveSmart India Technologies Private Limited. All rights reserved.
        </div>
        <div className="flex gap-4 text-navy-400">
          <a href="#" className="p-2.5 hover:text-white hover:bg-white/5 rounded-full transition-colors" title="Twitter">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="#" className="p-2.5 hover:text-white hover:bg-white/5 rounded-full transition-colors" title="LinkedIn">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
          <a href="#" className="p-2.5 hover:text-white hover:bg-white/5 rounded-full transition-colors" title="GitHub">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
