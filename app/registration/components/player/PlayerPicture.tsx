"use client";

import BackButton from "@/components/ui/BackButton";
import Image from "next/image";
import { Upload } from "lucide-react";

export default function PlayerPicture() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">

      {/* Header */}
      <div className="pt-4">
        <BackButton heading="Complete Profile" />

        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col p-6 pb-40 overflow-y-auto">

        <h2 className="font-semibold text-xl mb-4">Upload</h2>

        {/* Cover Photo Section */}
        <div className="flex flex-col">
          <label className="text-sm text-gray-300 mb-3">Cover Photo</label>

          <div className="flex flex-col items-center space-y-2">
            <div className="w-28 h-28 rounded-full bg-[#1A1A1A] flex items-center justify-center">
              <Image
                src="/icons/user-profile.svg"
                alt="profile"
                width={64}
                height={64}
                className="opacity-80"
              />
            </div>

            <button className="text-[#1E6BFF] text-sm font-medium">
              Upload
            </button>
          </div>
        </div>

        {/* Supporting Documents */}
        <div className="flex flex-col mt-8">
          <label className="text-sm text-gray-300">Upload supporting documents</label>
          <p className="text-xs text-gray-500 mb-3">(for the “Invite Club” optional)</p>

          <div className="w-full rounded-xl bg-[#1A1A1A] border border-[#333333] flex items-center justify-between px-4 py-4">
            <span className="text-sm text-gray-400">Upload</span>
            <Upload className="text-gray-400 w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Bottom Fixed Button */}
      <div className="px-6 pb-8">
        <button className="w-full bg-[#1E6BFF] text-white py-4 rounded-xl text-center text-base font-semibold">
          Send invite
        </button>
      </div>

    </div>
  );
}
