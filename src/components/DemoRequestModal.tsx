"use client";

import { useState } from "react";
import { Check, X, Shield, ArrowRight, Building, Users } from "lucide-react";

interface DemoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoRequestModal({ isOpen, onClose }: DemoRequestModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    fleetName: "",
    fleetSize: "individual",
    primaryGoal: "insurance",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2 && formData.fleetSize !== "individual") {
      setStep(2);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsDone(true);
    }, 1500);
  };

  const resetState = () => {
    setStep(1);
    setFormData({
      name: "",
      email: "",
      fleetName: "",
      fleetSize: "individual",
      primaryGoal: "insurance",
    });
    setIsDone(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/40 backdrop-blur-md transition-opacity">
      <div 
        className="w-full max-w-lg overflow-hidden bg-white border border-navy-100 rounded-3xl shadow-2xl transition-all duration-300 transform scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative px-8 pt-8 pb-4 flex justify-between items-start">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-brand-blue-700 bg-brand-blue-50 border border-brand-blue-100 rounded-full mb-3">
              <Shield className="w-3.5 h-3.5" /> Early Access
            </div>
            <h3 className="text-2xl font-bold text-navy-900 tracking-tight">
              {isDone ? "Access Confirmed" : "Request Platform Demo"}
            </h3>
          </div>
          <button 
            onClick={resetState} 
            className="p-2 text-navy-400 hover:text-navy-700 hover:bg-navy-50 rounded-full transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-8 pb-8">
          {isDone ? (
            <div className="flex flex-col items-center text-center py-6">
              <div className="w-16 h-16 bg-mint-50 border border-mint-100 rounded-full flex items-center justify-center text-mint-500 mb-4 animate-bounce">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              <h4 className="text-xl font-bold text-navy-900 mb-2">Welcome to DriveSmart early access!</h4>
              <p className="text-navy-500 text-sm leading-relaxed max-w-sm mb-6">
                Thank you, <span className="font-semibold text-navy-800">{formData.name}</span>. We've added you to the queue. An onboarding specialist will reach out to <span className="font-semibold text-navy-800">{formData.email}</span> shortly.
              </p>
              <button
                onClick={resetState}
                className="w-full py-3 px-6 bg-navy-900 hover:bg-navy-850 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 hover:shadow-navy-900/10 cursor-pointer"
              >
                Back to Dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {step === 1 ? (
                <>
                  <p className="text-navy-500 text-sm leading-relaxed mb-4">
                    Join over 500+ Indian logistics companies, fleet operators, and compliance officers saving up to 25% on annual insurance premiums.
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-2">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajan Mehta"
                      className="w-full px-4 py-3 bg-navy-50 border border-navy-200 focus:border-brand-blue-500 focus:bg-white rounded-xl text-navy-900 placeholder-navy-400 outline-none transition-all duration-200"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-2">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="rajan@company.in"
                      className="w-full px-4 py-3 bg-navy-50 border border-navy-200 focus:border-brand-blue-500 focus:bg-white rounded-xl text-navy-900 placeholder-navy-400 outline-none transition-all duration-200"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-2">
                      Scale / Segment
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        className={`flex items-center gap-2.5 p-3.5 border rounded-xl text-left cursor-pointer transition-all duration-200 ${
                          formData.fleetSize === "individual"
                            ? "border-brand-blue-500 bg-brand-blue-50/50 text-brand-blue-700 font-semibold"
                            : "border-navy-200 hover:border-navy-400 text-navy-600 bg-white"
                        }`}
                        onClick={() => setFormData({ ...formData, fleetSize: "individual" })}
                      >
                        <Users className="w-4 h-4 shrink-0" />
                        <span className="text-sm">Individual Driver</span>
                      </button>
                      <button
                        type="button"
                        className={`flex items-center gap-2.5 p-3.5 border rounded-xl text-left cursor-pointer transition-all duration-200 ${
                          formData.fleetSize !== "individual"
                            ? "border-brand-blue-500 bg-brand-blue-50/50 text-brand-blue-700 font-semibold"
                            : "border-navy-200 hover:border-navy-400 text-navy-600 bg-white"
                        }`}
                        onClick={() => setFormData({ ...formData, fleetSize: "fleet" })}
                      >
                        <Building className="w-4 h-4 shrink-0" />
                        <span className="text-sm">Logistics / Fleet</span>
                      </button>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 px-6 bg-brand-blue-600 hover:bg-brand-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-brand-blue-500/10 hover:shadow-brand-blue-500/20 transition-all duration-200 cursor-pointer"
                  >
                    {formData.fleetSize === "individual" ? "Submit Application" : "Continue to Fleet Setup"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-2">
                      Company / Fleet Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajan Transports"
                      className="w-full px-4 py-3 bg-navy-50 border border-navy-200 focus:border-brand-blue-500 focus:bg-white rounded-xl text-navy-900 placeholder-navy-400 outline-none transition-all duration-200"
                      value={formData.fleetName}
                      onChange={(e) => setFormData({ ...formData, fleetName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-2">
                      Primary Objective
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: "insurance", text: "Lower commercial motor premiums" },
                        { id: "compliance", text: "Monitor multi-state challans & permit expiries" },
                        { id: "safety", text: "Reduce accidents and score driver risks" },
                      ].map((item) => (
                        <label 
                          key={item.id}
                          className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-all duration-200 ${
                            formData.primaryGoal === item.id 
                              ? "border-brand-blue-500 bg-brand-blue-50/20 text-navy-800 font-semibold"
                              : "border-navy-200 hover:border-navy-400 text-navy-600 bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name="goal"
                            className="text-brand-blue-600"
                            checked={formData.primaryGoal === item.id}
                            onChange={() => setFormData({ ...formData, primaryGoal: item.id })}
                          />
                          <span className="text-sm">{item.text}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-3 px-6 bg-navy-50 hover:bg-navy-100 text-navy-700 font-semibold rounded-xl transition-all duration-200 cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-3 px-6 bg-brand-blue-600 hover:bg-brand-blue-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Request"}
                    </button>
                  </div>
                </>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
