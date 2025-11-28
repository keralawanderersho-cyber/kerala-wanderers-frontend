"use client";

import BackButton from "@/components/ui/BackButton";
import { ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CoachProfessionalInput,
  coachProfessionalSchema,
} from "@/lib/schemas/profile";
import { saveProfessionalData } from "@/store/slices/coach/coachSlice";
import { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";

const AGE_GROUPS = ["U10", "U14", "U18", "U20"] as const;

type CoachProfessionalProps = {
  onNext: () => void;
};

export default function CoachProfessional({ onNext }: CoachProfessionalProps) {
  const dispatch = useDispatch();

  // ---- Get stored data from Redux ----
  const professionalData = useSelector(
    (state: RootState) => state.coach.professionalData
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CoachProfessionalInput>({
    resolver: zodResolver(coachProfessionalSchema),

    // ---- Load Redux saved data into form ----
    defaultValues: {
      coachingLevel: professionalData?.coachingLevel ?? undefined,
      yearsOfExperience: professionalData?.yearsOfExperience ?? "",
      preferredAgeGroups: professionalData?.preferredAgeGroups ?? [],
      linkedClub: professionalData?.linkedClub ?? "",
      noClub: professionalData?.noClub ?? false,
    },
  });

  const selectedAgeGroups = watch("preferredAgeGroups") || [];
  const noClubSelected = watch("noClub");

  type AgeGroup = (typeof AGE_GROUPS)[number];
  const toggleAgeGroup = (age: AgeGroup) => {
    setValue(
      "preferredAgeGroups",
      selectedAgeGroups.includes(age)
        ? (selectedAgeGroups.filter((a) => a !== age) as AgeGroup[])
        : ([...selectedAgeGroups, age] as AgeGroup[])
    );
  };

  const onSubmit = (data: CoachProfessionalInput) => {
    dispatch(saveProfessionalData(data));

    onNext();
  };
  return (
    <div className="h-screen flex flex-col bg-background text-white">
      {/* ---- Fixed Header ---- */}
      <div className="shrink-0">
        <BackButton heading="Create Profile" />
        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* ---- Scrollable Form Container ---- */}
      <div className="flex-1 overflow-y-auto px-6 pt-6 pb-20">
        <form
          className="flex flex-col space-y-6 pb-10"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Coaching Level */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Coaching Level</label>
            <div className="relative">
              <select
                {...register("coachingLevel")}
                className="block w-full mt-2 bg-input text-text-primary rounded-2xl px-5 py-3 pr-12
                  border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand appearance-none transition"
              >
                <option value="">Select Level</option>
                <option value="D License">D License</option>
                <option value="C License">C License</option>
                <option value="B License">B License</option>
                <option value="A License">A License</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary pointer-events-none" />
            </div>
            {errors.coachingLevel && (
              <p className="text-red-400 text-xs">
                {errors.coachingLevel.message}
              </p>
            )}
          </div>

          {/* Years of Experience */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">
              Years of Experience
            </label>
            <input
              {...register("yearsOfExperience")}
              type="number"
              placeholder="Enter Years of Experience"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted
                rounded-2xl px-5 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
            {errors.yearsOfExperience && (
              <p className="text-red-400 text-xs">
                {errors.yearsOfExperience.message}
              </p>
            )}
          </div>

          {/* Preferred Age Groups */}
          <div className="flex flex-col space-y-3">
            <label className="text-text-primary text-sm">
              Preferred Age Group
            </label>

            {AGE_GROUPS.map((age) => (
              <label
                key={age}
                className="flex items-center space-x-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedAgeGroups.includes(age)}
                  onChange={() => toggleAgeGroup(age)}
                  className="w-5 h-5 rounded border-2 border-gray-600 text-brand focus:ring-brand accent-brand"
                />
                <span className="text-sm text-text-secondary">{age}</span>
              </label>
            ))}

            {errors.preferredAgeGroups && (
              <p className="text-red-400 text-xs">
                {errors.preferredAgeGroups.message}
              </p>
            )}
          </div>

          {/* Linked Club */}
          <div className="flex flex-col space-y-3">
            <label className="text-text-primary text-sm">Linked Club</label>

            <div className="relative">
              <select
                {...register("linkedClub")}
                disabled={noClubSelected}
                className={`block w-full bg-input text-text-primary rounded-2xl px-5 py-3 pr-12
                  border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand appearance-none transition
                  ${noClubSelected ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <option value="">Select Club</option>
                <option value="Kerala Wanderers">Kerala Wanderers</option>
                <option value="FC Kerala">FC Kerala</option>
              </select>

              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary pointer-events-none" />
            </div>

            {/* No Club Checkbox */}
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                {...register("noClub")}
                className="w-5 h-5 rounded border-2 border-gray-600 text-brand focus:ring-brand accent-brand"
              />
              <span className="text-sm text-text-secondary">No Club</span>
            </label>

            {errors.linkedClub && (
              <p className="text-red-400 text-xs">
                {errors.linkedClub.message}
              </p>
            )}
          </div>

          {/* Save & Continue */}
          <button
            type="submit"
            className="w-full bg-[#007BFF] text-white py-3 rounded-2xl mt-3
              hover:bg-blue-600 transition font-medium text-base"
          >
            Save & Continue
          </button>
        </form>
      </div>
    </div>
  );
}
