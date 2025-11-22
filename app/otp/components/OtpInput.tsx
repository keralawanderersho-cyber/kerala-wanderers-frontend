"use client";

import { verifyEmailOtp } from "@/app/actions/authActions";
import { ApiError } from "@/lib/errors/ApiError";
import { ArrowRight, Loader2 } from "lucide-react";
import { useRef, useState, useEffect } from "react";

export default function OtpInput({ email }: { email: string }) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [activeIndex, setActiveIndex] = useState(0);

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
      await verifyEmailOtp({
        email,
        otp: finalOtp,
      });

      // router.push("/signin?verified=true");
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        console.log(err.message, err.status);
      } else {
        console.log("Signup failed");
      }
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
    </>
  );
}
