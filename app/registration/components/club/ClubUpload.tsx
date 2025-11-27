"use client";

import { useState, useRef } from "react";
import BackButton from "@/components/ui/BackButton";
import { Shield, X } from "lucide-react";
import Image from "next/image";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { clubUploadSchema, ClubUploadSchema } from "@/lib/schemas/profile";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { saveUploadData } from "@/store/slices/club/clubSlice";
import { uploadProfileImage } from "@/app/actions/profileActions";

type ClubRegistrationProps = {
  onNext: () => void;
};

const ClubUpload = ({ onNext }: ClubRegistrationProps) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load saved data from Redux
  const savedLogo = useSelector(
    (state: RootState) => state.club.upload?.clubLogo
  );
  const savedFacilities = useSelector(
    (state: RootState) => state.club.upload?.facilities
  );

  const [preview, setPreview] = useState<string | null>(savedLogo || null);

  const {
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<ClubUploadSchema>({
    resolver: zodResolver(clubUploadSchema),
    defaultValues: {
      facilities: savedFacilities || [""],
    },
  });

  const facilities = useWatch({
    control,
    name: "facilities",
  });

  // Handle file upload and convert to base64
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setPreview(base64);

      try {
        await uploadProfileImage(file, "profilePicture");

        dispatch(
          saveUploadData({
            clubLogo: base64,
            facilities: facilities,
          })
        );
      } catch (error) {
        console.error("Upload failed:", error);
        alert("Failed to upload image.");
      }
    };

    reader.readAsDataURL(file);
  };

  // Add facility
  const addFacility = () => {
    setValue("facilities", [...facilities, ""]);
  };

  // Update facility
  const updateFacility = (index: number, value: string) => {
    const updated = [...facilities];
    updated[index] = value;
    setValue("facilities", updated);
  };

  // Remove facility
  const removeFacility = (index: number) => {
    setValue(
      "facilities",
      facilities.filter((_, i) => i !== index)
    );
  };

  const onSubmit = (data: ClubUploadSchema) => {
    if (!preview) {
      alert("Please upload a club logo first.");
      return;
    }

    // Save facilities to Redux
    dispatch(
      saveUploadData({
        clubLogo: preview,
        facilities: data.facilities,
      })
    );

    console.log("VALID FORM:", data);
    onNext();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="min-h-screen flex flex-col bg-background text-white"
    >
      {/* Header */}
      <BackButton heading="Club Registration" />

      <div className="flex mt-5">
        <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
        <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
      </div>

      {/* Scrollable Form Container */}
      <div className="flex flex-col p-6 pb-40 overflow-y-auto">
        {/* Upload Section Title */}
        <h2 className="text-lg font-semibold text-white mt-3 mb-5">Upload</h2>

        {/* Club Logo Upload */}
        <div className="flex flex-col items-center">
          <label className="text-sm text-gray-300 mb-3">Club Logo</label>

          <div className="relative w-28 h-28 rounded-full bg-input overflow-hidden flex justify-center items-center">
            {preview ? (
              <Image
                src={preview}
                alt="Club Logo"
                fill
                unoptimized
                className="object-cover rounded-full"
              />
            ) : (
              <Shield className="h-12 w-12 text-gray-400 opacity-70" />
            )}
          </div>

          <button
            type="button"
            className="text-[#4DA6FF] text-sm mt-3"
            onClick={() => fileInputRef.current?.click()}
          >
            Upload
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* List of Facilities */}
        <h3 className="text-white font-medium text-sm mt-8 mb-2">
          List of Facilities
        </h3>

        <div className="flex flex-col space-y-3">
          {facilities.map((facility, index) => (
            <div key={index} className="relative">
              <input
                type="text"
                value={facility}
                onChange={(e) => updateFacility(index, e.target.value)}
                placeholder="Enter Facilities"
                className="
                block w-full mt-2 bg-input text-text-primary placeholder-text-muted
                rounded-2xl px-5 py-3 border-2 border-transparent
                focus:outline-none focus:ring-2 focus:ring-brand transition
              "
              />

              {index > 0 && (
                <button
                  type="button"
                  onClick={() => removeFacility(index)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              )}

              {errors.facilities?.[index] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.facilities[index]?.message}
                </p>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addFacility}
            className="text-[#4DA6FF] text-sm font-medium mt-2"
          >
            + Add Facility
          </button>

          {/* General facilities array error */}
          {errors.facilities &&
            typeof errors.facilities.message === "string" && (
              <p className="text-red-500 text-sm mt-1">
                {errors.facilities.message}
              </p>
            )}
        </div>
      </div>

      {/* Next Button */}
      <div className="px-6 pb-6 sticky bottom-0 bg-background">
        <button
          type="submit"
          className="w-full bg-brand hover:cursor-pointer text-text-primary py-3 rounded-2xl font-medium"
        >
          Next
        </button>
      </div>
    </form>
  );
};

export default ClubUpload;
