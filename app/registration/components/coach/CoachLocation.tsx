"use client";

import BackButton from "@/components/ui/BackButton";
import { ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { coachLocationSchema, CoachLocationInput } from "@/lib/schemas/profile"; // adjust import based on your folder
import { saveLocationData } from "@/store/slices/coach/coachSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";

type CoachLocationProps = {
  onNext?: () => void;
};

export default function CoachLocation({ onNext }: CoachLocationProps) {
  const dispatch = useDispatch();

  // Load existing location data from Redux
  const locationData = useSelector(
    (state: RootState) => state.coach.locationData
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CoachLocationInput>({
    resolver: zodResolver(coachLocationSchema),
    defaultValues: {
      state: locationData?.state ?? "",
      district: locationData?.district ?? "",
      city: locationData?.city ?? "",
    },
  });

  useEffect(() => {
    if (locationData) {
      reset(locationData);
    }
  }, [locationData, reset]);

  const onSubmit = (data: CoachLocationInput) => {
    dispatch(saveLocationData(data));
    onNext?.();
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

      {/* ---- Scrollable Form ---- */}
      <div className="flex-1 px-6 pt-6 pb-20 overflow-y-auto">
        <form
          className="flex flex-col space-y-6 pb-10"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* State */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">State</label>
            <div className="relative">
              <select
                {...register("state")}
                className="block w-full mt-2 bg-input text-text-primary rounded-2xl px-5 py-3 pr-12
                border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand
                appearance-none transition"
              >
                <option value="">Select State</option>
                <option value="Kerala">Kerala</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Karnataka">Karnataka</option>
              </select>

              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary pointer-events-none" />
            </div>

            {errors.state && (
              <p className="text-red-400 text-xs">{errors.state.message}</p>
            )}
          </div>

          {/* District */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">District</label>
            <div className="relative">
              <select
                {...register("district")}
                className="block w-full mt-2 bg-input text-text-primary rounded-2xl px-5 py-3 pr-12
                border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand
                appearance-none transition"
              >
                <option value="">Select District</option>
                <option value="Ernakulam">Ernakulam</option>
                <option value="Thrissur">Thrissur</option>
                <option value="Kozhikode">Kozhikode</option>
              </select>

              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary pointer-events-none" />
            </div>

            {errors.district && (
              <p className="text-red-400 text-xs">{errors.district.message}</p>
            )}
          </div>

          {/* City/Village */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">City / Village</label>
            <input
              {...register("city")}
              type="text"
              placeholder="Enter City/Village"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted
                rounded-2xl px-5 py-3 border-2 border-transparent
                focus:outline-none focus:ring-2 focus:ring-brand transition"
            />

            {errors.city && (
              <p className="text-red-400 text-xs">{errors.city.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#007BFF] text-white py-3 rounded-2xl mt-8
              hover:bg-blue-600 transition font-medium text-base"
          >
            Save & Continue
          </button>
        </form>
      </div>
    </div>
  );
}
