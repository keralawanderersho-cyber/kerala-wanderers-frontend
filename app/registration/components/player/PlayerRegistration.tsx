"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  getAgeGroup,
  PlayerRegistrationFormInput,
  playerRegistrationSchema,
} from "@/lib/schemas/profile";
import { RootState } from "@/store/store";

import BackButton from "@/components/ui/BackButton";
import { ChevronDown } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { saveRegistrationData } from "@/store/slices/player/playerSlice";

type PlayerRegistrationProps = {
  onNext: () => void;
};

export default function PlayerRegistration({
  onNext,
}: PlayerRegistrationProps) {
  const dispatch = useDispatch();
    const storedData = useSelector(
    (state: RootState) => state.player.registrationData
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<PlayerRegistrationFormInput>({
    resolver: zodResolver(playerRegistrationSchema),
    defaultValues: storedData || {},
  });

  const dobValue = useWatch({
    control,
    name: "dob",
  });
  const ageGroup = dobValue ? getAgeGroup(dobValue) : "";

  const onSubmit = (data: PlayerRegistrationFormInput) => {
    const parsed = playerRegistrationSchema.parse(data);

    console.log(data, parsed, "this is form data....");

    dispatch(saveRegistrationData(parsed));

    onNext();
  };
  return (
    <>
      <div>
        <BackButton heading="Complete Profile" />

        <div className="flex">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent mt-5" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent mt-5" />
        </div>
      </div>

      {/* Scrollable container */}
      <div className="flex flex-col p-6 pb-20 grow overflow-y-auto max-h-screen">
        {/* ---- FORM ---- */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col space-y-5 pb-10"
        >
          {/* Player Name */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Player Name</label>
            <input
              {...register("playerName")}
              type="text"
              placeholder="Enter player full name"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted rounded-2xl px-5 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
            {errors.playerName && (
              <span className="text-red-400 text-xs">
                {errors.playerName.message}
              </span>
            )}
          </div>

          {/* Gender */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Gender</label>

            <div className="relative">
              <select
                {...register("gender")}
                className="
                  block w-full mt-2
                  bg-input text-text-primary placeholder-text-muted
                  rounded-2xl px-5 py-3
                  border-2 border-transparent
                  focus:outline-none focus:ring-2 focus:ring-brand
                  transition
                  appearance-none
                "
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>

              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary pointer-events-none" />
            </div>

            {errors.gender && (
              <span className="text-red-400 text-xs">
                {errors.gender.message}
              </span>
            )}
          </div>

          {/* Date of Birth */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Date of Birth</label>

            <input
              {...register("dob")}
              type="date"
              className="
                block w-full mt-2 bg-input text-text-primary placeholder-text-muted
                rounded-2xl px-5 py-3 border-2 border-transparent
                focus:outline-none focus:ring-2 focus:ring-brand transition
              "
            />

            {errors.dob && (
              <span className="text-red-400 text-xs">{errors.dob.message}</span>
            )}
          </div>

          {/* Age Group (Auto) */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">
              Age Group <span className="text-text-secondary">(Automatic)</span>
            </label>

            <input
              type="text"
              disabled
              value={ageGroup || ""}
              placeholder="Age Group"
              className="block w-full mt-2 bg-input text-text-primary rounded-2xl px-5 py-3 border-2 border-transparent"
            />
          </div>

          {/* Body Type */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Body Type</label>

            <input
              {...register("bodyType")}
              type="text"
              placeholder="Body type"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted rounded-2xl px-5 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
            />

            {errors.bodyType && (
              <span className="text-red-400 text-xs">
                {errors.bodyType.message}
              </span>
            )}
          </div>

          {/* Height */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Height (cm)</label>

            <input
              {...register("height", { valueAsNumber: true })}
              type="number"
              placeholder="Enter height in cm"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted rounded-2xl px-5 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
            />

            {errors.height && (
              <span className="text-red-400 text-xs">
                {errors.height.message}
              </span>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-brand text-text-primary py-3 rounded-2xl hover:cursor-pointer mt-3 font-medium flex items-center justify-center gap-2 transition"
          >
            Register
          </button>
        </form>
      </div>
    </>
  );
}
