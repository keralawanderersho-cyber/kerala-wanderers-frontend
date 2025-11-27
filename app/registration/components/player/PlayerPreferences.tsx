"use client";

import BackButton from "@/components/ui/BackButton";
import { ChevronDown } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { savePreferenceData } from "@/store/slices/player/playerSlice";
import { RootState } from "@/store/store";
import { PlayerPreferencesFormInput } from "@/lib/schemas/profile";
import { playerPreferencesSchema } from "@/lib/schemas/profile";

type PlayerPreferencesProps = {
  onNext: () => void;
};

const normalizeFootDominance = (
  value: string | undefined
): "left" | "right" | "both" => {
  if (value === "left" || value === "right" || value === "both") return value;
  return "left"; // default fallback
};

export default function PlayerPreferences({ onNext }: PlayerPreferencesProps) {
  const dispatch = useDispatch();

  const storedPreferences = useSelector(
    (state: RootState) => state.player.preferenceData
  );

  const defaultValues: PlayerPreferencesFormInput = {
    positions: storedPreferences?.positions || {
      defender: false,
      goalkeeper: false,
      midfielder: false,
      forward: false,
    },
    footDominance: normalizeFootDominance(storedPreferences?.footDominance),
  };

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PlayerPreferencesFormInput>({
    resolver: zodResolver(playerPreferencesSchema),
    defaultValues,
  });

  const onSubmit = (data: PlayerPreferencesFormInput) => {
    dispatch(savePreferenceData(data));
    onNext();
  };

  const positionsList = [
    { key: "defender", label: "Defender" },
    { key: "goalkeeper", label: "Goalkeeper" },
    { key: "midfielder", label: "Midfielder" },
    { key: "forward", label: "Forward" },
  ] as const;

  return (
    <div className="min-h-screen relative bg-background text-white flex flex-col">
      <div>
        <BackButton heading="Register Player" backPath="/registration?step=registration"/>
        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1">
        <div className="flex flex-col p-6 overflow-y-auto pb-24">
          {/* Positions */}
          <div className="flex flex-col space-y-3">
            <p className="text-sm text-gray-300">Preferred Playing Position</p>

            {positionsList.map((item) => (
              <Controller
                key={item.key}
                name={`positions.${item.key}`}
                control={control}
                render={({ field }) => (
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="h-4 w-4 rounded-md accent-blue-500"
                    />
                    <span className="text-sm text-white">{item.label}</span>
                  </label>
                )}
              />
            ))}

            {errors.positions && (
              <p className="text-red-400 text-xs mt-1">
                {errors.positions.message}
              </p>
            )}
          </div>

          {/* Foot Dominance */}
          <div className="flex flex-col space-y-1 mt-6">
            <label className="text-text-primary text-sm">Foot Dominance</label>
            <Controller
              name="footDominance"
              control={control}
              render={({ field }) => (
                <div className="relative">
                  <select
                    {...field}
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
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                    <option value="both">Both</option>
                  </select>

                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary pointer-events-none" />
                </div>
              )}
            />
            {errors.footDominance && (
              <p className="text-red-400 text-xs mt-1">
                {errors.footDominance.message}
              </p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="px-6 pb-2 absolute w-full bottom-0 lg:pb-12">
          <button
            type="submit"
            className="w-full bg-brand text-text-primary py-3 rounded-2xl hover:cursor-pointer mt-3 font-medium flex items-center justify-center gap-2 transition hover:opacity-90"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
}
