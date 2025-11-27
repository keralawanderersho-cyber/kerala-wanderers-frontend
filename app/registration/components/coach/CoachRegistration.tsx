"use client";

import BackButton from "@/components/ui/BackButton";
import { ChevronDown, Calendar } from "lucide-react";

type CoachRegistrationProps = {
  onNext: () => void;
};

export default function CoachRegistration({ onNext }: CoachRegistrationProps) {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col">
      {/* Top Section */}
      <div className="px-5 pt-6">
        <BackButton heading="Create Profile" />

        <h2 className="text-xl font-semibold mt-6">Coach Registration</h2>

        {/* Divider */}
        <div className="flex mt-4">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* Scrollable Form */}
      {/* IMPORTANT: add min-h-0 so overflow-y-auto works inside a column flex container */}
      <div className="flex-1 px-5 pt-5 pb-32 overflow-y-auto min-h-0">
        <form className="flex flex-col space-y-5">

          {/* Full Name */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">Full Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-white border border-[#2A2A2A] focus:outline-none"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">Email ID</label>
            <input
              type="email"
              placeholder="Enter Email"
              className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-white border border-[#2A2A2A] focus:outline-none"
            />
          </div>

          {/* Phone Number */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">Phone Number</label>
            <input
              type="text"
              placeholder="+91 7559061233"
              className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-white border border-[#2A2A2A] focus:outline-none"
            />
          </div>

          {/* Date of Birth */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">Date of Birth</label>
            <div className="relative">
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-white border border-[#2A2A2A] focus:outline-none"
              />
              <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Gender */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">Gender</label>
            <div className="relative">
              <select className="w-full rounded-xl bg-[#1A1A1A] p-4 text-sm text-white border border-[#2A2A2A] appearance-none focus:outline-none">
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* add extra content for demo/scrolling if needed */}
        </form>
      </div>

      {/* Bottom Button (fixed like mock) */}
      <div className="px-5 pb-6 sticky bottom-0 bg-[#0F0F0F]">
        <button
          type="button"
          onClick={onNext}
          className="w-full hover:cursor-pointer bg-[#1A73E8] text-white py-4 rounded-xl text-center text-base font-semibold"
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
}
