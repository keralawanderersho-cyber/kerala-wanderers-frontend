"use client";

import { useEffect, useRef, useState } from "react";
import BackButton from "@/components/ui/BackButton";
import { UploadCloud, Plus } from "lucide-react";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { uploadProfileImage } from "@/app/actions/profileActions";
import {
  addCertificate,
  setIdProof,
  setProfilePhoto,
  setResume,
} from "@/store/slices/coach/coachSlice";
import { setMediaValidity } from "@/store/slices/club/clubSlice";
import { RootState } from "@/store/store";

type CoachUploadProps = {
  onNext?: () => void;
};

export default function CoachUpload({ onNext }: CoachUploadProps) {
  const dispatch = useDispatch();

  // ---- Redux state ----
  const uploadData = useSelector((state: RootState) => state.coach.uploadData);

  // ---- State ----
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const [idProofName, setIdProofName] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [certificates, setCertificates] = useState<string[]>([""]);

  // ---- Validation Error State ----
  const [errors, setErrors] = useState({
    profile: "",
    idProof: "",
    certificates: [] as string[],
  });

  // ---- Refs ----
  const profileInputRef = useRef<HTMLInputElement>(null);
  const idProofRef = useRef<HTMLInputElement>(null);
  const resumeRef = useRef<HTMLInputElement>(null);
  const certificateRefs = useRef<HTMLInputElement[]>([]);

  useEffect(() => {
    if (!uploadData) return;

    const timer = setTimeout(() => {
      setProfilePreview(uploadData.profilePhoto || "");
      setIdProofName(uploadData.idProof || "");
      setResumeName(uploadData.resume || "");
      setCertificates(
        uploadData.certificates?.length ? uploadData.certificates : [""]
      );
    }, 0);

    return () => clearTimeout(timer);
  }, [uploadData]);

  // ---- Handlers ----
  const handleProfileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // ---- Step 1: Upload file to backend ----
      // Example: replace with your actual API call
      const response = await uploadProfileImage(file, "profilePicture");

      dispatch(setMediaValidity(response.data.validity));

      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        dispatch(setProfilePhoto(base64String));
      };
      reader.readAsDataURL(file);
} catch (err: unknown) {
  if (err instanceof Error) {
    console.error("Upload error:", err.message);
  } else {
    console.error("Upload error:", err);
  }
}

  };

  const handlePDFUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    index?: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Only PDF files are allowed.");
      return;
    }

    // Determine the type parameter for the backend
    const type:
      | "idProof"
      | "resume"
      | "certificate"
      | "profilePicture"
      | "addressProof" =
      index !== undefined
        ? "certificate"
        : e.target.name === "id-proof"
        ? "idProof"
        : e.target.name === "resume"
        ? "resume"
        : "certificate"; // fallback

    try {
      // Upload to backend
      const response = await uploadProfileImage(file, type);

      // Dispatch to Redux
      if (type === "idProof") {
        dispatch(setIdProof(file.name));
      } else if (type === "resume") {
        dispatch(setResume(file.name));
      } else if (type === "certificate" && index !== undefined) {
        const updated = [...certificates];
        updated[index] = file.name;
        dispatch(addCertificate(file.name));
      }

      dispatch(setMediaValidity(response.data.validity));

      // Clear error
      if (type === "idProof") setErrors((prev) => ({ ...prev, idProof: "" }));
      if (type === "certificate" && index !== undefined) {
        const certErrors = [...errors.certificates];
        certErrors[index] = "";
        setErrors((prev) => ({ ...prev, certificates: certErrors }));
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload file. Please try again.");
    }
  };

  const addCertificateField = () => {
    setCertificates([...certificates, ""]);
    setErrors((prev) => ({
      ...prev,
      certificates: [...prev.certificates, ""],
    }));
  };

  // ---- Submit Validation ----
  const handleSubmit = () => {
    let valid = true;
    const newErrors = {
      profile: "",
      idProof: "",
      certificates: [...errors.certificates],
    };

    // Profile image
    if (!profilePreview) {
      newErrors.profile = "Profile photo is required";
      valid = false;
    }

    // ID proof
    if (!idProofName) {
      newErrors.idProof = "ID proof is required";
      valid = false;
    }

    // Certificates
    certificates.forEach((cert, index) => {
      if (!cert) {
        newErrors.certificates[index] = "Certificate is required";
        valid = false;
      }
    });

    setErrors(newErrors);

    if (!valid) return;

    onNext?.();
  };

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* Top Section */}
      <div>
        <BackButton heading="Create Profile" />
        <div className="flex mt-5">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent" />
        </div>
      </div>

      {/* Scrollable Section - ONLY CHANGE MADE */}
      <div className="flex-1 px-6 pt-6 overflow-y-auto pb-8">
        <div className="flex flex-col space-y-8">
          {/* Profile Upload */}
          <div className="flex flex-col items-center">
            <div
              className="w-32 h-32 rounded-full bg-input border-2 border-dashed border-gray-600 flex items-center justify-center overflow-hidden cursor-pointer"
              onClick={() => profileInputRef.current?.click()}
            >
              {profilePreview ? (
                <Image
                  src={profilePreview}
                  alt="Profile Preview"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <UploadCloud className="h-12 w-12 text-text-secondary" />
              )}
            </div>

            <button
              type="button"
              onClick={() => profileInputRef.current?.click()}
              className="mt-4 text-brand text-sm font-medium hover:underline"
            >
              Upload Photo
            </button>

            <input
              type="file"
              accept="image/*"
              hidden
              ref={profileInputRef}
              onChange={handleProfileUpload}
            />

            {errors.profile && (
              <p className="text-red-400 text-xs mt-2">{errors.profile}</p>
            )}
          </div>

          {/* ==== Document Uploads === */}
          <div className="space-y-6">
            {/* ID Proof */}
            <div>
              <UploadField
                label="ID Proof"
                fileName={idProofName}
                onClick={() => idProofRef.current?.click()}
              />
              <input
                type="file"
                accept="application/pdf"
                name="id-proof"
                hidden
                ref={idProofRef}
                onChange={handlePDFUpload}
              />

              {errors.idProof && (
                <p className="text-red-400 text-xs mt-1">{errors.idProof}</p>
              )}
            </div>

            {/* Resume */}
            <UploadField
              label="Resume or Bio"
              optional
              fileName={resumeName}
              onClick={() => resumeRef.current?.click()}
            />
            <input
              type="file"
              accept="application/pdf"
              name="resume"
              hidden
              ref={resumeRef}
              onChange={handlePDFUpload}
            />

            {/* Certificates */}
            <div className="flex flex-col space-y-4">
              <label className="text-text-primary text-sm">
                Coaching Certificate(s)
              </label>

              {certificates.map((fileName, index) => (
                <div key={index}>
                  <UploadField
                    fileName={fileName}
                    onClick={() => certificateRefs.current[index]?.click()}
                  />

                  <input
                    type="file"
                    accept="application/pdf"
                    hidden
                    ref={(el) => {
                      if (el) certificateRefs.current[index] = el;
                    }}
                    onChange={(e) => handlePDFUpload(e, index)}
                  />

                  {errors.certificates[index] && (
                    <p className="text-red-400 text-xs mt-1">
                      {errors.certificates[index]}
                    </p>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={addCertificateField}
                className="flex items-center gap-2 text-brand text-sm font-medium hover:underline"
              >
                <Plus className="h-4 w-4" />
                Add Another Certificate
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Button */}
        <div className="mt-8">
          <button
            onClick={handleSubmit}
            className="w-full bg-[#007BFF] text-white py-3 rounded-2xl text-base font-medium hover:bg-blue-600 transition"
          >
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  );
}

/* Reusable Field Component */
function UploadField({
  label,
  optional,
  fileName,
  onClick,
}: {
  label?: string;
  optional?: boolean;
  fileName: string;
  onClick: () => void;
}) {
  return (
    <div className="flex flex-col space-y-1 w-full">
      {label && (
        <label className="text-text-primary text-sm">
          {label}
          {optional && (
            <span className="text-text-secondary ml-1">(Optional)</span>
          )}
        </label>
      )}

      <div onClick={onClick} className="relative cursor-pointer">
        <input
          type="text"
          readOnly
          value={fileName}
          placeholder="No file chosen"
          className="block w-full bg-input text-text-primary placeholder-text-muted
            rounded-2xl px-5 py-3 pr-12 border-2 border-transparent
            focus:outline-none focus:ring-2 focus:ring-brand transition cursor-pointer"
        />
        <UploadCloud className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary pointer-events-none" />
      </div>
    </div>
  );
}
