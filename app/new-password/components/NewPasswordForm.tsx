"use client";

import { ArrowRight, EyeIcon, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, ResetPasswordFormData } from "@/lib/schemas/auth";
import { resetPassword } from "@/app/actions/authActions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function NewPasswordForm({ token }: { token: string }) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    setLoading(true);
    try {
      const result = await resetPassword({
        newPassword: data.password,
        token,
      });

      if (result.success) {
        router.replace(`/signin`);
      } else {
        toast.error(result.message);
      }
    } catch (err: unknown) {
      console.error("Unexpected error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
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
          disabled={loading}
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
    </form>
  );
}
