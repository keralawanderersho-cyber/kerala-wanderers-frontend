"use client";

import BackButton from "@/components/ui/BackButton";
import { useState } from "react";

export default function PlayerConsent() {
  const [form, setForm] = useState({
    confirmDetails: false,
    agreeTerms: false,
  });

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">

      {/* Header */}
      <div className="pt-4">
        <BackButton heading="" />

        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col p-6 pb-40">
        <h2 className="text-2xl font-semibold leading-tight">
          Confirmation & <br /> Consent
        </h2>

        {/* Checkbox 1 */}
        <label className="flex items-start space-x-3 mt-6 cursor-pointer">
          <input
            type="checkbox"
            checked={form.confirmDetails}
            onChange={(e) =>
              setForm({ ...form, confirmDetails: e.target.checked })
            }
            className="h-4 w-4 rounded border-gray-500 accent-blue-500 mt-1"
          />
          <span className="text-sm text-gray-300 leading-5">
            I confirm all details are accurate and authorized.
          </span>
        </label>

        {/* Checkbox 2 */}
        <label className="flex items-start space-x-3 mt-6 cursor-pointer">
          <input
            type="checkbox"
            checked={form.agreeTerms}
            onChange={(e) =>
              setForm({ ...form, agreeTerms: e.target.checked })
            }
            className="h-4 w-4 rounded border-gray-500 accent-blue-500 mt-1"
          />
          <span className="text-sm text-gray-300 leading-5">
            I agree to the platform’s terms and conditions.
          </span>
        </label>
      </div>
      {/* Bottom Fixed Button */}
      <div className="px-6 pb-8">
        <button className="w-full bg-[#1E6BFF] text-white py-4 rounded-xl text-center text-base font-semibold">
          Submit
        </button>
      </div>
    </div>
  );
}
