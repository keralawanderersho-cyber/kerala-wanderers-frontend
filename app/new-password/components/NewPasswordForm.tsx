"use client";

import { ArrowRight, EyeIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, ResetPasswordFormData } from "@/lib/schemas/auth";

export default function NewPasswordForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = (data: ResetPasswordFormData) => {
    alert("Password reset successful!");
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-5">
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
            {...register("password")}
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

        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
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
            {...register("confirmPassword")}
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

        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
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
