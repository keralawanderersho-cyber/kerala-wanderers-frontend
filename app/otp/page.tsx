"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";

export default function VerifyAccountPage() {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Focus the first input at page load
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
      <div className="pt-8 px-6 flex items-center">
        <Link href="#" className="text-text-primary opacity-80">
          <ArrowLeft className="h-6 w-6" />
        </Link>

        <div className="h-7 w-px bg-text-primary opacity-40 mx-3"></div>
      </div>

      <div className="flex flex-col p-6 grow">
        <h1 className="text-text-primary text-3xl font-bold mt-8">Verify Account</h1>
        <p className="text-text-secondary text-sm mt-2">
          Please verify your account by entering the
          <br />
          OTP sent to you.
        </p>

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
          className="w-full bg-brand hover:bg-brand-hover hover:cursor-pointer
                      text-primary py-3 mt-8 rounded-2xl 
                      font-medium flex items-center justify-center gap-2
                      transition"
        >
          Confirm
          <ArrowRight className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center mt-6 text-sm text-text-secondary">
          <p>
            Didn&apos;t received code?{" "}
            <Link
              href="/resend-otp"
              className="text-brand underline hover:text-brand-hover font-medium"
            >
              Resend OTP
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
