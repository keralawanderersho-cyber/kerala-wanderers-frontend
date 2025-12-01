"use server";

import { cookies } from "next/headers";
import { fetchWithAuth } from "@/lib/fetchWithAuth";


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

    const res = await fetchWithAuth(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      requireAuth: false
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

    console.log(payload, "checking otp")

    const res = await fetchWithAuth(`${BASE_URL}/auth/verify-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      requireAuth: false
    });

    const json = await res.json();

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

// Signin server action
export async function signInUser(data: {
  email: string;
  password: string;
}) {
  try {
    const payload = {
      identifier: data.email,
      password: data.password,
    };

    const res = await fetchWithAuth(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload),
      requireAuth: false
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.message || "Invalid credentials. Please try again.",
        status: res.status,
      };
    }

    const cookieStore = await cookies();

    // Store token in HTTP-only cookie (secure)
    cookieStore.set("accessToken", json.data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    // Store profileCompleted as normal cookie (accessible on client)
    cookieStore.set("profileCompleted", JSON.stringify(json.data.profileCompleted), {
      httpOnly: false,   // <-- visible to client
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return {
      success: true,
      data: {
        user: json.data.user,
        profileCompleted: json.data.profileCompleted,
      },
    };
  } catch (error) {
    console.error("Sign in error:", error);
    return {
      success: false,
      message: "Network error. Please check your connection and try again.",
    };
  }
}


// Forgot pw server action
export async function forgotPassword(identifier: string) {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ identifier }),
      requireAuth: false
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.message || "Something went wrong!",
        status: res.status,
      };
    }

    return {
      success: true,
      message: json.message,
    };
  } catch (error) {
    console.error("Forgot password error:", error);
    return {
      success: false,
      message: "Server error. Try again later.",
      status: 500,
    };
  }
}

// otp for pw reset server actions
export async function verifyUserForPasswordReset(data: {
  identifier: string;
  otp: string;
}) {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/auth/verify-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        identifier: data.identifier,
        otp: data.otp,
      }),
      requireAuth: false
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.message || "Verification failed",
        status: res.status,
      };
    }

    return {
      success: json.success,
      message: json.message,
      token: json.token,
    };
  } catch (error) {
    console.error("Verify user error:", error);
    return {
      success: false,
      message: "Server error. Try again later.",
      status: 500,
    };
  }
}


export async function resetPassword(data: {
  token: string;
  newPassword: string;
}) {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/auth/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        token: data.token,
        newPassword: data.newPassword,
      }),
      requireAuth: false
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.message || "Failed to reset password",
        status: res.status,
      };
    }

    return {
      success: json.success,
      message: json.message,
    };
  } catch (error) {
    console.error("Reset password error:", error);
    return {
      success: false,
      message: "Server error. Try again later.",
      status: 500,
    };
  }
}


export async function resendOtp(data: { identifier: string; type: string }) {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/auth/resend-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        identifier: data.identifier,
        type: data.type,
      }),
      requireAuth: false
    });

    const json = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: json.message || "Unable to resend OTP",
        status: res.status,
      };
    }

    return {
      success: json.success,
      message: json.message,
    };
  } catch (error) {
    console.error("Resend OTP error:", error);
    return {
      success: false,
      message: "Server error. Try again later.",
      status: 500,
    };
  }
}