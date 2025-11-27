"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpFormData } from "../../../lib/schemas/auth";
import { signUpUser } from "@/app/actions/authActions";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function SignUpForm({ role }: { role: string }) {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpFormData) => {
    setLoading(true);
    try {
      const result = await signUpUser({
        ...data,
        role: role,
      });

      console.log(result, "Signup Response")

      if(result.success){
        router.push(`/otp?type=verify&email=${data.email}`);
      }else{
        toast.error(result.message)
      }

    } catch (err: unknown) {
      console.error("Unexpected error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      {/* Email */}
      <div>
        <label htmlFor="email" className="text-text-primary text-sm opacity-80">
          Email / Phone
        </label>
        <input
          type="email"
          id="email"
          {...register("email")}
          className="block w-full mt-2 bg-input text-text-primary placeholder-text-muted rounded-2xl px-5 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
          placeholder="Enter your email or phone"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <label
          htmlFor="password"
          className="text-text-primary text-sm opacity-80"
        >
          Password
        </label>
        <div className="relative mt-2">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            {...register("password")}
            className="w-full bg-input text-text-primary placeholder-text-muted rounded-2xl px-6 py-3 pr-14 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
            placeholder="Enter your password"
          />
          {showPassword ? (
            <EyeOff
              className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer"
              onClick={() => setShowPassword(false)}
            />
          ) : (
            <Eye
              className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer"
              onClick={() => setShowPassword(true)}
            />
          )}
        </div>
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <label
          htmlFor="confirm"
          className="text-text-primary text-sm opacity-80"
        >
          Confirm Password
        </label>
        <div className="relative mt-2">
          <input
            type={showConfirm ? "text" : "password"}
            id="confirm"
            {...register("confirmPassword")}
            className="w-full bg-input text-text-primary placeholder-text-muted rounded-2xl px-6 py-3 pr-14 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
            placeholder="Confirm your password"
          />
          {showConfirm ? (
            <EyeOff
              className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer"
              onClick={() => setShowConfirm(false)}
            />
          ) : (
            <Eye
              className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer"
              onClick={() => setShowConfirm(true)}
            />
          )}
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
            Sign Up
            <ArrowRight className="h-5 w-5" />
          </>
        )}
      </button>

      <p className="text-center text-text-secondary text-sm mt-5">
        Already have an account?{" "}
        <Link
          href="/signin"
          className="text-brand font-medium underline hover:text-brand-hover"
        >
          Sign In
        </Link>
      </p>
    </form>
  );
}
