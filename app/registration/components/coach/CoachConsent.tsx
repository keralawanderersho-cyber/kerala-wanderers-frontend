"use client";

import BackButton from "@/components/ui/BackButton";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import {
  createCoachProfile,
} from "@/app/actions/profileActions";
import { useRouter } from "next/navigation";

export default function CoachConsent() {
    const router = useRouter()
  const [form, setForm] = useState({
    confirmDetails: false,
    agreeTerms: false,
  });

  const registration = useSelector(
    (state: RootState) => state.coach.registrationData
  );
  const professional = useSelector(
    (state: RootState) => state.coach.professionalData
  );
  const location = useSelector((state: RootState) => state.coach.locationData);

  const upload = useSelector((state: RootState) => state.coach.uploadData);

  const handleNext = async () => {
    if (!registration || !professional || !location || !upload) {
      alert("Missing required profile data!");
      return;
    }

    try {
      const payload = {
        fullName: registration.fullName,
        dateOfBirth: registration.dob,
        gender: registration.gender.toLowerCase(),

        certificationLevel: professional.coachingLevel,
        yearsOfExperience: Number(professional.yearsOfExperience),
        preferredAgeGroup: professional.preferredAgeGroups, // array

        clubId: "asdfsadfasdfhasjdfhadsjkf",

        state: location.state,
        district: location.district,
        city: location.city,
      };

      console.log(payload, "this is the payload....");
      const res = await createCoachProfile(payload);

      console.log("COACH CREATED:", res);

      // navigate if needed
      router.push(`/registration?step=review`, { scroll: false });
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* Header */}
      <div>
        <BackButton
          heading="Complete Profile"
          backPath="/registration?step=upload"
        />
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
