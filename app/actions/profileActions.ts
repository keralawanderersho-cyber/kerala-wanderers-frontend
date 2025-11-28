"use server";

import { cookies } from "next/headers";
import { PlayerProfileInput, PlayerProfileResponse } from "@/types/player";
import { ClubProfileInput, ClubProfileResponse } from "@/types/club";
import { CoachProfileInput, CoachProfileResponse } from "@/types/coach";

const BASE_URL = process.env.BASE_URL;

export const uploadProfileImage = async (file: File, fileName: string) => {
  try {
    // Validate file
    if (!file || file.size === 0) {
      throw new Error("Invalid file");
    }

    // Get token
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      throw new Error("No token found in cookies");
    }

    // Prepare form data
    const formData = new FormData();
    formData.append(fileName, file);

    // Upload
    const res = await fetch(`${BASE_URL}/profile/file`, {
      method: "POST",
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Backend response:", errorText);
      throw new Error(`Upload failed: ${res.status} - ${errorText}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Image upload failed:", err);
    throw err;
  }
};

// Server action to create/update player profile
export async function createPlayerProfile(
  data: PlayerProfileInput
): Promise<PlayerProfileResponse> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      throw new Error("No token found in cookies");
    }

    const res = await fetch(`${BASE_URL}/profile/player`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({player: data}),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to create player profile: ${errorText}`);
    }

    const json: PlayerProfileResponse = await res.json();
    return json;
  } catch (err) {
    console.error("Player profile creation failed:", err);
    throw err;
  }
}

export async function createClubProfile(
  data: ClubProfileInput
): Promise<ClubProfileResponse> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      throw new Error("No token found in cookies");
    }

    const res = await fetch(`${BASE_URL}/profile/club`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({club: data}),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to create club profile: ${errorText}`);
    }

    const json: ClubProfileResponse = await res.json();
    return json;
  } catch (err) {
    console.error("Club profile creation failed:", err);
    throw err;
  }
}


export async function createCoachProfile(data: CoachProfileInput): Promise<CoachProfileResponse> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      throw new Error("No token found in cookies");
    }

    const res = await fetch(`${BASE_URL}/profile/coach`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({coach: data}), 
      cache: "no-store",
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Backend error:", errorText);
      throw new Error(`Failed to create coach profile: ${errorText}`);
    }

    const json = await res.json();
    return json;
  } catch (err) {
    console.error("Coach profile creation failed:", err);
    throw err;
  }
}
