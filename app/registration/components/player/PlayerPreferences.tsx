"use client";

import BackButton from "@/components/ui/BackButton";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function PlayerPreferences() {
  const [positions, setPositions] = useState({
    defender: true,
    goalkeeper: false,
    midfielder: true,
    forward: true,
  });

  const togglePosition = (key: string) => {
    setPositions((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <div>
        <BackButton heading="Register Player" />

        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col p-6 pb-32 overflow-y-auto">
        {/* <h2 className="font-semibold text-lg mb-4">Player Preferences</h2> */}

        {/* Preferred Playing Position */}
        <div className="flex flex-col space-y-3">
          <p className="text-sm text-gray-300">Preferred Playing Position</p>

          {[
            { key: "defender", label: "Defender" },
            { key: "goalkeeper", label: "Goalkeeper" },
            { key: "midfielder", label: "Midfielder" },
            { key: "forward", label: "Forward" },
          ].map((item) => (
            <label key={item.key} className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={positions[item.key as keyof typeof positions]}
                onChange={() => togglePosition(item.key)}
                className="h-4 w-4 rounded-md accent-blue-500"
              />
              <span className="text-sm text-white">{item.label}</span>
            </label>
          ))}
        </div>

        {/* Foot Dominance */}
        <div className="flex flex-col mt-6 space-y-2">
          <label className="text-sm text-gray-300">Foot Dominance</label>

          <div className="relative">
            <select className="w-full rounded-xl bg-[#1A1A1A] border border-[#333] px-4 py-4 text-sm text-white appearance-none focus:outline-none">
              <option>Select</option>
              <option>Left</option>
              <option>Right</option>
              <option>Both</option>
            </select>

            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="px-6 pb-8">
        <button className="w-full bg-[#1E6BFF] text-white py-4 rounded-xl text-center text-base font-semibold">
          Send invite
        </button>
      </div>
    </div>
  );
}
