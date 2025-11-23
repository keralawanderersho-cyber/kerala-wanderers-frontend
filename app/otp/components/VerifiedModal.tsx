"use client";

import { Check } from "lucide-react";

interface VerifiedModalProps {
  open: boolean;
  onClose: () => void;
  onGetStarted: () => void;
}

export default function VerifiedModal({
  open,
  onClose,
  onGetStarted,
}: VerifiedModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-none"
        onClick={onClose}
      />

      <div className="relative z-50 w-[80%] max-w-sm rounded-3xl border border-[#393C43] bg-surface p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20">
          <Check className="h-7 w-7 text-green-500" />
        </div>

        <h2 className="mb-2 text-xl font-semibold text-white">
          Account Verified
        </h2>

        <p className="mb-6 text-sm text-gray-300">
          Your account has been successfully verified.
        </p>

        <button
          onClick={onGetStarted}
          className="w-full rounded-2xl bg-blue-600 py-3 text-white font-medium hover:bg-blue-700 transition"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
