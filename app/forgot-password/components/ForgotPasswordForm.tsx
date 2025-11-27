"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordSchema,
  ForgotPasswordFormData,
} from "@/lib/schemas/auth";
import { useState } from "react";
import { forgotPassword } from "@/app/actions/authActions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setLoading(true);
    try {
      const result = await forgotPassword(data.email);

      console.log(result, "Forgot pw otp")

      if (result.success) {
        router.push(`/otp?actionType=verify&email=${data?.email}`);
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
    <form onSubmit={handleSubmit(onSubmit)} className="mt-10">
      <label
        htmlFor="email-phone"
        className="text-text-primary text-sm opacity-80"
      >
        Email / Phone
      </label>

      <input
        id="email-phone"
        type="text"
        {...register("email")}
        className="w-full h-12 mt-2 px-4 bg-input text-text-primary placeholder-text-muted rounded-xl text-base 
          focus:outline-none focus:ring-2 focus:ring-brand transition-shadow duration-200"
        placeholder="Enter email or phone number"
      />
      {errors.email && (
        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
      )}

      {/* <button
        type="submit"
        className="w-full bg-brand hover:bg-brand-hover hover:cursor-pointer
          text-primary py-3 mt-7 rounded-2xl 
          font-medium flex items-center justify-center gap-2
          transition"
      >
        Confirm
        <ArrowRight className="h-5 w-5" />
      </button> */}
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
