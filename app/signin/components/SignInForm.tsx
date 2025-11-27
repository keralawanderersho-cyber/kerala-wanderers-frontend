"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, SignInFormData } from "@/lib/schemas/auth";
import { signInUser } from "@/app/actions/authActions";
import { toast } from "sonner";

export default function SignInForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async (data: SignInFormData) => {
    setLoading(true);
    try {
      const result = await signInUser({
        ...data,
      });

      console.log(result, "Signin Response")

      if (result.success) {
        if(result.data?.profileCompleted){
          router.replace("/home")
        }else{
        router.replace(`/registration`);
        }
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
    <>
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        {/* Email / Phone */}
        <div>
          <label
            htmlFor="email"
            className="text-text-primary text-sm opacity-80"
          >
            Email / Phone
          </label>
          <div className="mt-2">
            <input
              type="email"
              id="email"
              {...register("email")}
              className="w-full bg-input text-text-primary placeholder-text-muted rounded-2xl px-6 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
              placeholder="Enter your email or phone"
            />
          </div>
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
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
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
              Sign in
              <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>
      </form>

      {/* Links */}
      <div className="flex flex-col items-center mt-6 text-sm text-text-secondary">
        <p className="mb-4">
          Don&apos;t have an account?{" "}
          <Link
            href="/role"
            className="text-brand underline hover:text-brand-hover font-medium"
          >
            Sign Up
          </Link>
        </p>

        <Link
          href="/forgot-password"
          className="text-brand underline hover:text-brand-hover text-sm font-medium"
        >
          Forgot Password
        </Link>
      </div>
    </>
  );
}
