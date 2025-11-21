"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function ForgotPasswordForm() {
  const [value, setValue] = useState("elementary221b@gmail.com");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // you can send API request here
    alert("OTP sent to: " + value);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-10">
      <label
        htmlFor="email-phone"
        className="text-text-primary text-sm opacity-80"
      >
        Email / Phone
      </label>

      <input
        id="email-phone"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full h-12 mt-2 px-4 bg-input text-text-primary placeholder-text-muted rounded-xl text-base 
          focus:outline-none focus:ring-2 focus:ring-brand transition-shadow duration-200"
        placeholder="Enter email or phone number"
      />

      <button
        type="submit"
        className="w-full bg-brand hover:bg-brand-hover hover:cursor-pointer
          text-primary py-3 mt-7 rounded-2xl 
          font-medium flex items-center justify-center gap-2
          transition"
      >
        Confirm
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  );
}
