"use client";

import BackButton from "@/components/ui/BackButton";
import { UserRound } from "lucide-react";
import { useRef, useState } from "react";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { saveImageData } from "@/store/slices/player/playerSlice";
import { RootState } from "@/store/store";
import { uploadProfileImage } from "@/app/actions/profileActions";

type PlayerUploadProps = {
  onNext: () => void;
};

export default function PlayerUpload({ onNext }: PlayerUploadProps) {
  const dispatch = useDispatch();

  const savedImage = useSelector(
    (state: RootState) => state.player.profileImage?.image
  );

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const displayImage = imagePreview || savedImage;


const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async () => {
    const base64 = reader.result as string;

    setImagePreview(base64);

    // Upload to server immediately
    try {
      const res = await uploadProfileImage(file, "profilePicture");
      dispatch(
        saveImageData({
          image: base64, // base64 stays same
          validity: res.data.validity, // server returns validity
        })
      );
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload image.");
    }
  };

  reader.readAsDataURL(file);
};


  // Handle Next Click → Upload image to server
const handleNext = () => {
  if (!displayImage) {
    alert("Please upload an image first.");
    return;
  }
  onNext();
};

  return (
    <div className="min-h-screen relative bg-background text-white flex flex-col">
      {/* Header */}
      <div>
        <BackButton heading="Complete Profile" backPath="/registration?step=preferences"/>
        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col p-6 pb-40 overflow-y-auto">
        <div className="flex flex-col">
          <label className="text-sm text-gray-300 mb-3">Cover Photo</label>

          <div className="flex flex-col items-center space-y-2">
            <div className="relative w-28 h-28 rounded-full bg-input overflow-hidden flex justify-center items-center">
              {displayImage ? (
                <Image
                  src={displayImage}
                  alt="Preview"
                  fill
                  unoptimized
                  className="object-cover rounded-full"
                />
              ) : (
                <UserRound size={64} className="opacity-80 text-gray-400" />
              )}
            </div>

            <button
              className="text-[#1E6BFF] text-sm font-medium"
              onClick={() => fileInputRef.current?.click()}
            >
              Upload
            </button>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileSelect}
            />
          </div>
        </div>
      </div>

      {/* Next Button */}
      <div className="px-6 pb-2 absolute w-full bottom-0 lg:pb-12">
        <button
          type="button"
          onClick={handleNext}
          className="w-full bg-brand text-text-primary py-3 rounded-2xl hover:cursor-pointer mt-3 font-medium flex items-center justify-center gap-2 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}
