"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import BackButton from "@/components/ui/BackButton";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { clubAddressSchema, ClubAddressSchema } from "@/lib/schemas/profile";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { saveAddressData } from "@/store/slices/club/clubSlice";
import { uploadProfileImage } from "@/app/actions/profileActions";

type ClubRegistrationProps = {
  onNext: () => void;
};

const ClubAddress = ({ onNext }: ClubRegistrationProps) => {
  const dispatch = useDispatch();

  // Get existing data from Redux
  const addressData = useSelector((state: RootState) => state.club.address);

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState(
    addressData?.addressProof ?? ""
  );
  const [uploadedFileError, setUploadedFileError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClubAddressSchema>({
    resolver: zodResolver(clubAddressSchema),
    defaultValues: addressData || {
      location: "",
      city: "",
      pinCode: "",
    },
  });

  const onSubmit = async (data: ClubAddressSchema) => {
    console.log("Validated Data:", data);

    // Check required file
    if (!uploadedFileName) {
      setUploadedFileError("This field is required");
      return;
    }

    try {
      // 1. Upload file to backend
      if(uploadedFile){
      const uploadedResponse = await uploadProfileImage(
        uploadedFile as File,
        "addressProof"
      );
      console.log("Uploaded:", uploadedResponse);
    }

      // 2. Save to Redux (store filename or URL returned by backend)
      dispatch(
        saveAddressData({
          ...data,
          addressProof: uploadedFileName,
        })
      );

      // 3. Go to next step
      onNext();
    } catch (err) {
      console.error("Upload failed:", err);
      setUploadedFileError("Failed to upload file. Try again.");
    }
  };

  return (
    <>
      {/* ----- Back Button + Divider ----- */}
      <div>
        <BackButton heading="Club Registration" />

        <div className="flex">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent mt-5" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent mt-5" />
        </div>
      </div>

      {/* ----- Content Container ----- */}
      <div className="flex flex-col p-6 pb-20 grow overflow-y-auto max-h-screen">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col space-y-5 pb-10"
        >
          {/* Location */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Location</label>
            <input
              {...register("location")}
              type="text"
              placeholder="Enter location"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted 
                rounded-2xl px-5 py-3 border-2 border-transparent 
                focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
            {errors.location && (
              <p className="text-red-500 text-xs mt-1">
                {errors.location.message}
              </p>
            )}
          </div>

          {/* City */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">City</label>
            <input
              {...register("city")}
              type="text"
              placeholder="Enter city"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted 
                rounded-2xl px-5 py-3 border-2 border-transparent 
                focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
            {errors.city && (
              <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>
            )}
          </div>

          {/* Pin Code */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Pin Code</label>
            <input
              {...register("pinCode")}
              type="text"
              placeholder="Enter pin code"
              className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted 
                rounded-2xl px-5 py-3 border-2 border-transparent 
                focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
            {errors.pinCode && (
              <p className="text-red-500 text-xs mt-1">
                {errors.pinCode.message}
              </p>
            )}
          </div>

          {/* Address Proof Upload */}
          <div className="flex flex-col space-y-1">
            <label className="text-text-primary text-sm">Address Proof</label>

            <input
              type="file"
              id="addressProof"
              className="hidden"
              accept=".pdf"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                setUploadedFile(file); // store File locally
                setUploadedFileName(file.name); // store filename for UI
                setUploadedFileError("");
              }}
            />

            <label
              htmlFor="addressProof"
              className="w-full mt-2 bg-input text-text-primary rounded-2xl px-5 py-3 
      border-2 border-transparent flex justify-between items-center cursor-pointer"
            >
              <span>{uploadedFileName || "Upload"}</span>
              <Upload className="h-5 w-5 text-text-secondary" />
            </label>

            {uploadedFileError && (
              <p className="text-red-500 text-xs mt-1">{uploadedFileError}</p>
            )}
          </div>

          {/* Submit Button */}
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

export default ClubAddress;
