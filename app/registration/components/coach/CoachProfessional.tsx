"use client";

import { ChevronDown } from "lucide-react";

type CoachProfessionalProps = {
  onNext: () => void;
};

export default function CoachProfessional({
  onNext,
}: CoachProfessionalProps) {
  return (
    <div className="flex flex-col p-6 pb-24 h-screen overflow-y-auto bg-[#0D0D0D] text-white">
      {/* Header */}
      <div className="mb-6">
        <p className="text-sm opacity-80">Create Profile</p>
        <h2 className="text-lg font-semibold mt-1">Professional Details</h2>

        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* FORM */}
      <form className="flex flex-col space-y-6 pb-10">
        {/* Coaching Level */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm text-text-primary">Coaching Level</label>
          <div className="relative">
            <select className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-gray-200 border border-gray-700 appearance-none focus:outline-none">
              <option>Select Level</option>
              <option>D License</option>
              <option>C License</option>
              <option>B License</option>
              <option>A License</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
          </div>
        </div>

        {/* Years of Experience */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm text-text-primary">Years of Experience</label>
          <input
            type="text"
            placeholder="Enter Years of Experience"
            className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-gray-200 border border-gray-700 focus:outline-none"
          />
        </div>

        {/* Preferred Age Groups */}
        <div className="flex flex-col space-y-3">
          <label className="text-sm text-text-primary">Preferred Age Group</label>

          <div className="flex items-center space-x-3">
            <input type="checkbox" className="w-4 h-4" />
            <span className="text-sm text-gray-300">U10</span>
          </div>

          <div className="flex items-center space-x-3">
            <input type="checkbox" className="w-4 h-4" />
            <span className="text-sm text-gray-300">U14</span>
          </div>

          <div className="flex items-center space-x-3">
            <input type="checkbox" className="w-4 h-4" />
            <span className="text-sm text-gray-300">U18</span>
          </div>

          <div className="flex items-center space-x-3">
            <input type="checkbox" className="w-4 h-4" />
            <span className="text-sm text-gray-300">U20</span>
          </div>
        </div>

        {/* Linked Club */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm text-text-primary">Linked Club</label>

          <div className="relative">
            <select className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-gray-200 border border-gray-700 appearance-none focus:outline-none">
              <option>Select Club</option>
              <option>Kerala Wanderers</option>
              <option>FC Kerala</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
          </div>

          <div className="flex items-center space-x-3 mt-2">
            <input type="checkbox" className="w-4 h-4" />
            <span className="text-sm text-gray-300">No Club</span>
          </div>
        </div>

        {/* Button */}
        <button
          type="button"
          onClick={() => onNext()}
          className="w-full bg-[#2563EB] text-white py-4 rounded-xl text-base font-semibold mt-4 hover:bg-blue-600"
        >
          Save & Continue
        </button>
      </form>
    </div>
  );
}
