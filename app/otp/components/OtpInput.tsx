"use client";

import { verifyEmailOtp, verifyUserForPasswordReset } from "@/app/actions/authActions";
import { ArrowRight, Loader2 } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { toast } from "sonner";
import VerifiedModal from "./VerifiedModal";
import { useRouter } from "next/navigation";


export default function OtpInput({
  email,
  actionType,
}: {
  email: string;
  actionType: string;
}) {
  console.log(email, actionType, "dadada")
  const router = useRouter()
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [activeIndex, setActiveIndex] = useState(0);

  const [verified, setVerified] = useState(false);

  const [loading, setLoading] = useState(false);

  const isOtpComplete = otp.every((digit) => digit !== "");

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
      setActiveIndex(index + 1);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setActiveIndex(index - 1);
    }
  };

  const handleSubmit = async () => {
    const finalOtp = otp.join("");

    setLoading(true);
    try {
      if (actionType === "verify") {
        const result = await verifyEmailOtp({
          email,
          otp: finalOtp,
        });
        console.log(result)

        if (result.success) {
          setVerified(true)
          setOtp(["", "", "", ""])
        } else {
          toast.error(result.message);
        }
      } else if (actionType === "reset") {
        const result = await verifyUserForPasswordReset({
          identifier: email,
          otp: finalOtp,
        });

        if (result.success && result.token) {
          router.push(`/new-password?token=${result.token}`);
        } else {
          toast.error(result.message);
        }
      } else {
        return;
      }

      // router.push("/signin?verified=true");
    } catch (err: unknown) {
      console.error("Unexpected error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* OTP Inputs */}
      <div className="flex justify-between gap-4 mt-10">
        {[0, 1, 2, 3].map((i) => (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el;
            }}
            type="text"
            maxLength={1}
            value={otp[i]}
            onChange={(e) => handleChange(e.target.value, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onFocus={() => setActiveIndex(i)}
            className={`w-16 h-16 bg-input text-primary text-3xl text-center rounded-xl 
              focus:outline-none border-2 transition-colors duration-200
              ${
                activeIndex === i
                  ? "border-blue-600 caret-white"
                  : "border-transparent"
              }
            `}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading || !isOtpComplete}
        className={`w-full bg-brand text-text-primary py-3 rounded-2xl mt-6 font-medium flex items-center justify-center gap-2 transition
    ${
      loading
        ? "opacity-70 cursor-not-allowed"
        : "hover:bg-brand-hover cursor-pointer"
    }
  `}
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <>
            Confirm
            <ArrowRight className="h-5 w-5" />
          </>
        )}
      </button>
      <VerifiedModal
        open={verified}
        onClose={() => setVerified(false)}
        onGetStarted={() => {
          router.push("/signin");
        }}
      />
    </>
  );
}
