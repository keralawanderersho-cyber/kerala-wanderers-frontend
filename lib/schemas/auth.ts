import { z } from "zod";
import { emailRegex, passwordRegex } from "../regex";


// Signup form schema
export const signUpSchema = z
  .object({
    email: z.string()
      .refine((val) => emailRegex.test(val), {
        message: "Must be a valid email address",
      }),
    password: z.string()
      .min(6, "Password must be at least 6 characters")
      .regex(passwordRegex, "Password must include uppercase, lowercase, and a number"),
    confirmPassword: z.string().min(6, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Type inference for useForm
export type SignUpFormData = z.infer<typeof signUpSchema>;


// Signin form schema
export const signInSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .refine((val) => emailRegex.test(val), {
      message: "Enter a valid email",
    }),
  password: z.string().min(1, "Password is required"),
});

export type SignInFormData = z.infer<typeof signInSchema>;