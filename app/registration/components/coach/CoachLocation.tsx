"use client";

import BackButton from "@/components/ui/BackButton";
import { ChevronDown } from "lucide-react";

export default function CoachLocation() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col">
      {/* Top Section */}
      <div className="px-5 pt-6">
        <BackButton heading="Create Profile" />

        <h2 className="text-xl font-semibold mt-6">Location</h2>

        {/* Divider */}
        <div className="w-full bg-[#726C6C] h-0.5 shadow-md mt-5" />
      </div>

      {/* Scrollable Form */}
      <div className="flex-1 px-5 pt-5 pb-28 overflow-y-auto">
        <form className="flex flex-col space-y-5">
          {/* State */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">State</label>
            <div className="relative">
              <select className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-white border border-[#2A2A2A] appearance-none focus:outline-none">
                <option>Select State</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* District */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">District</label>
            <div className="relative">
              <select className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-white border border-[#2A2A2A] appearance-none focus:outline-none">
                <option>Select District</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* City/Village */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">City/Village</label>
            <input
              type="text"
              placeholder="Enter City/Village"
              className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-white border border-[#2A2A2A] focus:outline-none"
            />
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start space-x-3">
            <input type="checkbox" className="mt-1 h-4 w-4" />
            <p className="text-sm text-gray-300">
              I agree to the
              <span className="text-[#1A73E8]"> Terms and Conditions</span>
            </p>
          </div>

          {/* Info Valid Checkbox */}
          <div className="flex items-start space-x-3">
            <input type="checkbox" className="mt-1 h-4 w-4" />
            <p className="text-sm text-gray-300">
              All information provided is true and valid
            </p>
          </div>
        </form>
      </div>

      {/* Bottom Button */}
      <div className="px-5 pb-6">
        <button
          type="button"
          className="w-full bg-[#1A73E8] text-white py-4 rounded-xl text-center text-base font-semibold"
        >
          I Agree
        </button>
      </div>
    </div>
  );
}