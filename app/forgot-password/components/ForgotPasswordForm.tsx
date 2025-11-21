"use client";

import { ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordSchema,
  ForgotPasswordFormData,
} from "@/lib/schemas/auth";

export default function ForgotPasswordForm() {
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

  const onSubmit = (data: ForgotPasswordFormData) => {
    alert("OTP sent to: " + data.email);
    // call your API here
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
