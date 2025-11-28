"use client";

import BackButton from "@/components/ui/BackButton";

export default function CoachUnderReview() {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* ---- Header ---- */}
      <div>
        <BackButton heading="Coach Verification" backPath="/dashboard" />
        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* ---- Content ---- */}
      <div className="px-6 pt-10">
        <h1 className="text-2xl font-semibold leading-snug">
          Your application is <br /> under review
        </h1>

        <p className="text-sm text-gray-300 leading-6 mt-4 pr-4">
          Our admin team is currently reviewing your details to ensure everything
          is accurate and secure. This may take a few moments. We appreciate your
          patience and will notify you once the verification is complete.
        </p>
      </div>

      {/* ---- Bottom Button ---- */}
      <div className="px-6 pb-2 absolute bottom-0 w-full lg:pb-5">
        <button
          type="button"
          className="w-full bg-[#3478F6] text-white py-3 rounded-2xl mt-3 font-medium"
        >
          Ok, Got it
        </button>
      </div>
    </div>
  );
}
