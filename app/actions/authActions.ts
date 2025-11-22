"use server";

const BASE_URL = process.env.BASE_URL;

//Signup server action
export async function signUpUser(data: {
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
}) {
  try {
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
      return {
        success: false,
        message: json.message || "Something went wrong",
        status: res.status,
      };
    }

    return json;
  } catch (error) {
    console.error("Verification error:", error);
    return {
      success: false,
      message: "Network error. Please check your connection and try again.",
    };
  }
}

// Verify email server action
export async function verifyEmailOtp(data: { email: string; otp: string }) {
  try {
    const payload = {
      email: data.email,
      otp: data.otp,
    };

    const res = await fetch(`${BASE_URL}/auth/verify-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    console.log(res.status, json, res.ok);

    if (!res.ok) {
      return {
        success: false,
        message: json.message || "Invalid OTP. Please try again.",
        status: res.status,
      };
    }

    return json;
  } catch (error) {
    console.error("Verification error:", error);
    return {
      success: false,
      message: "Network error. Please check your connection and try again.",
    };
  }
}
