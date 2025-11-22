"use server";

import { ApiError } from "@/lib/errors/ApiError";

const BASE_URL = process.env.BASE_URL;

export async function signUpUser(data: {
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
}) {
  if (!data.role) {
    throw new Error("User role is required");
  }

  const payload = {
    identifier: data.email,
    password: data.password,
    role: data.role,
  };

  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = await res.json();

  if (!res.ok) {
    throw new ApiError(res.status, json.message);
  }

  return json;
}

// Sign In Server Action
export async function signInUser(data: {
  emailOrPhone: string;
  password: string;
}) {
  const res = await fetch(`${BASE_URL}/signin`, {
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
