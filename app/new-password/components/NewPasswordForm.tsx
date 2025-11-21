"use client";

import { ArrowRight, EyeIcon } from "lucide-react";
import { useState } from "react";

export default function NewPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !confirm) {
      alert("Please fill in both fields.");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match.");
      return;
    }

    alert("Password reset successful!");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5">

      {/* Password */}
      <div>
        <label
          htmlFor="password"
          className="text-text-primary opacity-80 text-sm font-medium"
        >
          Password
        </label>

        <div className="relative mt-2">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-12 px-4 pr-12 bg-input text-text-primary placeholder-text-muted 
                       rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-brand 
                       border-2 border-transparent transition-all duration-200"
            placeholder="Enter password"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 right-0 pr-4 flex items-center
                       text-gray-400 hover:text-white transition"
          >
            <EyeIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div className="mt-5">
        <label
          htmlFor="confirm-password"
          className="text-text-primary opacity-80 text-sm font-medium"
        >
          Confirm Password
        </label>

        <div className="relative mt-2">
          <input
            id="confirm-password"
            type={showConfirm ? "text" : "password"}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full h-12 px-4 pr-12 bg-input text-text-primary placeholder-text-muted 
                       rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-brand 
                       border-2 border-transparent transition-all duration-200"
            placeholder="Re-enter password"
          />

          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            className="absolute inset-y-0 right-0 pr-4 flex items-center
                       text-gray-400 hover:text-white transition"
          >
            <EyeIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-brand hover:bg-brand-hover hover:cursor-pointer
                   text-text-primary py-3 mt-8 rounded-2xl font-medium flex 
                   items-center justify-center gap-2 transition"
      >
        Confirm
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  );
}
