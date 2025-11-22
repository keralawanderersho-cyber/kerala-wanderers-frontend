"use server";

import { cookies } from "next/headers";

const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "";

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

export async function fetchWithToken(url: string, options: FetchOptions = {}) {
  // Await cookies() because it's async in Next.js 16+
  const cookieStore = await cookies();

  const accessToken = cookieStore.get("accessToken")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;

  // Initialize headers safely as Record<string, string>
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`;

  // First request
  let res = await fetch(`${API_BASE_URL}${url}`, { ...options, headers });

  // If unauthorized, try refreshing
  if (res.status === 401 && refreshToken) {
    const refreshRes = await fetch(`${API_BASE_URL}/api/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: refreshToken }),
    });

    if (!refreshRes.ok) throw new Error("Refresh token failed");

    const refreshData = await refreshRes.json();

    // Update access token cookie
    cookieStore.set("accessToken", refreshData.accessToken, {
      httpOnly: true,
      path: "/",
    });

    // Retry original request with new token
    headers["Authorization"] = `Bearer ${refreshData.accessToken}`;
    res = await fetch(`${API_BASE_URL}${url}`, { ...options, headers });
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Request failed");
  }

  return res.json();
}
