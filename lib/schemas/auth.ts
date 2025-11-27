import { z } from "zod";
import { emailRegex, passwordRegex } from "../regex";

// reusable field schemas
const emailFieldSchema = z
  .string()
  .min(1, "Email is required")
  .refine((val) => emailRegex.test(val), {
    message: "Enter a valid email",
  });

const passwordFieldSchema = z
  .string()
  .min(6, "Password must be at least 6 characters")
  .regex(
    passwordRegex,
    "Password must include uppercase, lowercase, and a number"
  );

const confirmPasswordFieldSchema = z
  .string()
  .min(6, "Confirm password is required");


//----------- Signup form schema -------------
export const signUpSchema = z
  .object({
    email: emailFieldSchema,
    password: passwordFieldSchema,
    confirmPassword: confirmPasswordFieldSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Type inference for useForm
export type SignUpFormData = z.infer<typeof signUpSchema>;

//----------- Signin form schema ----------------------
export const signInSchema = z.object({
  email: emailFieldSchema,
  password: z.string().min(1, "Password is required"),
});

export type SignInFormData = z.infer<typeof signInSchema>;

//----------------- Forgot password schema -------------
export const forgotPasswordSchema = z.object({
  email: emailFieldSchema,
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

//------------------Reset password schema----------------
export const resetPasswordSchema = z
  .object({
    password: passwordFieldSchema,
    confirmPassword: confirmPasswordFieldSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
  });

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
