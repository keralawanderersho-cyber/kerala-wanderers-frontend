"use server";

import { cookies } from "next/headers";
import { refreshAccessToken } from "./auth";

export async function fetchWithAuth(
  url: string,
  options: RequestInit & { requireAuth?: boolean } = {}
) {
  const cookieStore = await cookies();
  let accessToken = cookieStore.get("accessToken")?.value;

  const requireAuth = options.requireAuth ?? true; // default: true

  // --------- PUBLIC REQUESTS (NO AUTH) ---------
  if (!requireAuth) {
    return fetch(url, options); 
  }

  // --------- PROTECTED REQUESTS (AUTH REQUIRED) ---------
  if (!accessToken) {
    accessToken = await refreshAccessToken();
    if (!accessToken) throw new Error("Unauthenticated");
  }

  const headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${accessToken}`,
    Accept: "application/json",
  };

  let res = await fetch(url, { ...options, headers });

  // Retry if expired
  if (res.status === 401) {
    accessToken = await refreshAccessToken();
    if (!accessToken) throw new Error("Session expired");

    res = await fetch(url, {
      ...options,
      headers: { ...headers, Authorization: `Bearer ${accessToken}` },
    });
  }

  return res;
}
