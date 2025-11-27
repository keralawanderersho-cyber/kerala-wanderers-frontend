"use client";

import BackButton from "@/components/ui/BackButton";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { createPlayerProfile } from "@/app/actions/profileActions";
import { FootDominance, PlayerPosition } from "@/types/player";
import { useRouter } from "next/navigation";


type PositionFlags = Record<string, boolean>;


function getSelectedPosition(positions: PositionFlags) {
  return Object.keys(positions).find((p) => positions[p]) || "forward";
}

export default function PlayerConsent() {
  const router = useRouter()
  const [form, setForm] = useState({
    confirmDetails: false,
    agreeTerms: false,
  });

  const registration = useSelector(
    (state: RootState) => state.player.registrationData
  );
  const preferences = useSelector(
    (state: RootState) => state.player.preferenceData
  );

  const handleNext = async () => {
    if (!registration || !preferences) {
      alert("Missing required profile data!");
      return;
    }

    const payload = {
      fullName: registration.playerName,
      // age: calculateAge(registration.dob),
      dateOfBirth: registration.dob,
      gender: registration.gender.toLocaleLowerCase(),
      position: getSelectedPosition(preferences.positions) as PlayerPosition,
      footDominance: preferences.footDominance as FootDominance,
      bodyType: registration.bodyType,
      height: Number(registration.height), 
    };

    console.log(payload, "this is prof payload....")

    try {
      const res = await createPlayerProfile(payload);

      console.log("PLAYER CREATED:", res);
      router.push("/home");
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* Header */}
      <div>
        <BackButton heading="Complete Profile" backPath="/registration?step=upload" />
        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col p-6 ">
        <h2 className="text-2xl font-semibold leading-tight">
          Confirmation & <br /> Consent
        </h2>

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

        <label className="flex items-start space-x-3 mt-6 cursor-pointer">
          <input
            type="checkbox"
            checked={form.agreeTerms}
            onChange={(e) => setForm({ ...form, agreeTerms: e.target.checked })}
            className="h-4 w-4 rounded border-gray-500 accent-blue-500 mt-1"
          />
          <span className="text-sm text-gray-300 leading-5">
            I agree to the platform’s terms and conditions.
          </span>
        </label>
      </div>

      {/* Next Button */}
      <div className="px-6 pb-2 absolute w-full bottom-0 lg:pb-5">
        <button
          type="button"
          disabled={!(form.confirmDetails && form.agreeTerms)}
          onClick={handleNext}
          className={`w-full bg-brand text-text-primary py-3 rounded-2xl mt-3 font-medium flex justify-center transition ${
            !(form.confirmDetails && form.agreeTerms)
              ? "opacity-50 cursor-not-allowed"
              : "cursor-pointer"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
