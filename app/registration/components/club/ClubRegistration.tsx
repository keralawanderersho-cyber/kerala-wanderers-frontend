"use client";

import { ChevronDown } from "lucide-react";
import BackButton from "@/components/ui/BackButton";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { clubRegistrationSchema, ClubRegistrationSchema } from "@/lib/schemas/profile";
import { useDispatch, useSelector } from "react-redux";
import { saveRegistrationData } from "@/store/slices/club/clubSlice";
import { RootState } from "@/store/store";

type ClubRegistrationProps = {
  onNext: () => void;
};

const ClubRegistration = ({ onNext }: ClubRegistrationProps) => {
    const dispatch = useDispatch();
  const registrationData = useSelector(
    (state: RootState) => state.club.registrationData
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClubRegistrationSchema>({
    resolver: zodResolver(clubRegistrationSchema),
    defaultValues: registrationData || {
      clubName: "",
      state: "",
      district: "",
      managerName: "",
    },
  });

const onSubmit = (data: ClubRegistrationSchema) => {
  console.log("FORM DATA:", data);

  // Save to Redux
  dispatch(saveRegistrationData(data));

  // Move to next step
  onNext();
};

  return (
    <>
      {/* ---- Top Back Button + Divider ---- */}
      <div>
        <BackButton heading="Club Registration" />

        <div className="flex">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent mt-5" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent mt-5" />
        </div>
      </div>

      {/* ---- Scroll Container ---- */}
      <div className="flex flex-col p-6 pb-20 grow overflow-y-auto max-h-screen">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col space-y-5 pb-10"
        >
          {/* Club Name */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Club Name</label>
            <input
              {...register("clubName")}
              type="text"
              placeholder="Enter Club Name"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted
                rounded-2xl px-5 py-3 border-2 border-transparent
                focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
            {errors.clubName && (
              <p className="text-red-500 text-xs mt-1">
                {errors.clubName.message}
              </p>
            )}
          </div>

          {/* State */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">State</label>
            <div className="relative">
              <select
                {...register("state")}
                className="block w-full mt-2 bg-input text-text-primary rounded-2xl px-5 py-3
                  border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand
                  appearance-none transition"
              >
                <option value="">Select State</option>
                <option value="Kerala">Kerala</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
              </select>

              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2
                h-5 w-5 text-text-secondary pointer-events-none"
              />
            </div>
            {errors.state && (
              <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>
            )}
          </div>

          {/* District */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">District</label>
            <div className="relative">
              <select
                {...register("district")}
                className="block w-full mt-2 bg-input text-text-primary rounded-2xl px-5 py-3
                  border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand
                  appearance-none transition"
              >
                <option value="">Select District</option>
                <option value="Kozhikode">Kozhikode</option>
                <option value="Ernakulam">Ernakulam</option>
              </select>

              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2
                h-5 w-5 text-text-secondary pointer-events-none"
              />
            </div>
            {errors.district && (
              <p className="text-red-500 text-xs mt-1">
                {errors.district.message}
              </p>
            )}
          </div>

          {/* Manager Name */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Manager Name</label>
            <input
              {...register("managerName")}
              type="text"
              placeholder="Enter Manager Name"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted
                rounded-2xl px-5 py-3 border-2 border-transparent
                focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
            {errors.managerName && (
              <p className="text-red-500 text-xs mt-1">
                {errors.managerName.message}
              </p>
            )}
          </div>

          {/* Save & Continue */}
          <button
            type="submit"
            className="w-full bg-[#007BFF] text-white py-3 rounded-2xl mt-4
              hover:bg-blue-600 transition font-medium"
          >
            Save & Continue
          </button>
        </form>
      </div>
    </>
  );
};

export default ClubRegistration;
