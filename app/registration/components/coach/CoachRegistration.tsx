"use client";
import BackButton from "@/components/ui/BackButton";
import { ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CoachRegistrationInput,
  coachRegistrationSchema,
} from "@/lib/schemas/profile";
import { useDispatch, useSelector } from "react-redux";
import { saveRegistrationData } from "@/store/slices/coach/coachSlice";
import { RootState } from "@/store/store";
import { useEffect } from "react";

type CoachRegistrationProps = {
  onNext: () => void;
};

export default function CoachRegistration({ onNext }: CoachRegistrationProps) {
  const dispatch = useDispatch();
  const registrationData = useSelector(
    (state: RootState) => state.coach.registrationData
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CoachRegistrationInput>({
    resolver: zodResolver(coachRegistrationSchema),
    defaultValues: registrationData || {
      fullName: "",
      dob: "",
      gender: "",
    },
  });

  useEffect(() => {
    if (registrationData) {
      reset(registrationData);
    }
  }, [registrationData, reset]);

  const onSubmit = (data: CoachRegistrationInput) => {
    dispatch(saveRegistrationData(data)); // save to redux
    onNext(); // move to next page
  };

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* ---- Top Back Button + Divider ---- */}
      <div>
        <BackButton heading="Create Profile" />

        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* ---- Scrollable Form Container ---- */}
      <div className="flex-1 px-6 pt-6 pb-20 overflow-y-auto">
        <form
          className="flex flex-col space-y-6 pb-10"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Full Name */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Full Name</label>
            <input
              {...register("fullName")}
              type="text"
              placeholder="Enter Name"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted
                rounded-2xl px-5 py-3 border-2 border-transparent
                focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
            {errors.fullName && (
              <p className="text-red-400 text-xs mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Date of Birth */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Date of Birth</label>

            <div className="relative">
              <input
                {...register("dob")}
                type="date"
                className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted
        rounded-2xl px-5 py-3 pr-3 border-2 border-transparent
        focus:outline-none focus:ring-2 focus:ring-brand transition
        [schema-dark]" // ensures dark mode date picker UI
              />

              {/* <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary pointer-events-none" /> */}
            </div>

            {errors.dob && (
              <p className="text-red-400 text-xs mt-1">{errors.dob.message}</p>
            )}
          </div>

          {/* Gender */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Gender</label>
            <div className="relative">
              <select
                {...register("gender")}
                className="block w-full mt-2 bg-input text-text-primary rounded-2xl px-5 py-3 pr-12
                border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand
                appearance-none transition"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2
                h-5 w-5 text-text-secondary pointer-events-none"
              />
            </div>
            {errors.gender && (
              <p className="text-red-400 text-xs mt-1">
                {errors.gender.message}
              </p>
            )}
          </div>

          {/* Save & Continue Button */}
          <button
            type="submit"
            className="w-full bg-[#007BFF] text-white py-3 rounded-2xl mt-6
              hover:bg-blue-600 transition font-medium text-base"
          >
            Save & Continue
          </button>
        </form>
      </div>
    </div>
  );
}
