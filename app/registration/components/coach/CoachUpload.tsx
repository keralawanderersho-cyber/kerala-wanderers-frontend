"use client";

import BackButton from "@/components/ui/BackButton";
import { UploadCloud } from "lucide-react";

type CoachUploadProps = {
  onNext: () => void;
};

export default function CoachUpload({ onNext }: CoachUploadProps) {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col">
      {/* Top Section */}
      <div className="px-5 pt-6">
        <BackButton heading="Create Profile" />

        <h2 className="text-xl font-semibold mt-6">Document Uploads</h2>

        {/* Divider */}
        <div className="w-full bg-[#726C6C] h-0.5 shadow-md mt-5" />
      </div>

      {/* Scrollable Form */}
      <div className="flex-1 px-5 pt-5 pb-28 overflow-y-auto">
        <div className="flex flex-col items-center mt-2">
          {/* Profile Photo */}
          <div className="w-28 h-28 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center">
            <UploadCloud className="h-10 w-10 text-gray-400" />
          </div>
          <button className="text-[#1A73E8] mt-3 text-sm">Upload</button>
        </div>

        {/* Document Inputs */}
        <div className="mt-8 flex flex-col space-y-5">
          {/* ID Proof */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">ID Proof</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Upload"
                className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-gray-400 border border-[#2A2A2A] focus:outline-none"
                readOnly
              />
              <UploadCloud className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Resume / Bio */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">
              Resume or Bio (Optional)
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Upload"
                className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-gray-400 border border-[#2A2A2A] focus:outline-none"
                readOnly
              />
              <UploadCloud className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Coaching Certificates */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">
              Coaching Certificate(s)
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Upload"
                className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-gray-400 border border-[#2A2A2A] focus:outline-none"
                readOnly
              />
              <UploadCloud className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
          </div>

          <button className="text-[#1A73E8] text-sm">+ Add Certificate</button>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="px-5 pb-6">
        <button
          onClick={() => onNext()}
          type="button"
          className="w-full bg-[#1A73E8] text-white py-4 rounded-xl text-center text-base font-semibold"
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
}
