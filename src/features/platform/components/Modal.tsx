"use client";

import { ReactNode } from "react";
import { X } from "lucide-react";

type ModalProps = {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  widthClass?: string;
};

export default function Modal({ isOpen, title, children, onClose, widthClass = "max-w-lg" }: ModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/45 px-4 py-8">
      <div className={`w-full ${widthClass} rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl`}>
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
          <h3 className="text-lg font-semibold text-[#0B1324]">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg border border-[#E5E7EB] p-2 text-[#6B7280] transition hover:bg-[#F8FAFC]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
}
