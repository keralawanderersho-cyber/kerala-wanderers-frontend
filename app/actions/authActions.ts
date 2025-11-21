"use server";

import { cookies } from "next/headers";

// Example: Sign Up Server Action
export async function signUpUser(data: {
  email: string;
  password: string;
  confirmPassword: string;
}) {
  // Call your Next.js backend endpoint or directly use DB logic
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Signup failed");
  }

  const user = await res.json();

  // Optionally set cookies here if needed
  // cookies().set("token", user.token);

  return user;
}

// Example: Sign In Server Action
export async function signInUser(data: { emailOrPhone: string; password: string }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Signin failed");
  }

  const user = await res.json();

  // Optionally set cookies
  // cookies().set("token", user.token);

  return user;
}
