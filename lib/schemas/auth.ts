import { z } from "zod";

// Regex patterns
const emailRegex = /^\S+@\S+\.\S+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/; // Min 6 chars, uppercase, lowercase, number

// Signup form schema
export const signUpSchema = z
  .object({
    email: z.string()
      .refine((val) => emailRegex.test(val), {
        message: "Must be a valid email or 10-digit phone number",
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
