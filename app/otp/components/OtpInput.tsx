"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";

export default function OtpInput() {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const handleSubmit = () => {
    const finalOtp = otp.join("");
    alert("Your OTP is: " + finalOtp);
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
        disabled={!isOtpComplete} 
        className="w-full bg-brand hover:bg-brand-hover hover:cursor-pointer
          text-primary py-3 mt-8 rounded-2xl 
          font-medium flex items-center justify-center gap-2
          transition"
      >
        Confirm
        <ArrowRight className="h-5 w-5" />
      </button>
    </>
  );
}
