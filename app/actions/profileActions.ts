"use server";

import { cookies } from "next/headers";
import { PlayerProfileInput, PlayerProfileResponse } from "@/types/player";
import { ClubProfileInput, ClubProfileResponse } from "@/types/club";
import { CoachProfileInput, CoachProfileResponse } from "@/types/coach";
import { fetchWithAuth } from "@/lib/fetchWithAuth";

const BASE_URL = process.env.BASE_URL;

export const uploadProfileImage = async (file: File, fileName: string) => {
  try {
    // Validate file
    if (!file || file.size === 0) {
      throw new Error("Invalid file");
    }

    // Prepare form data
    const formData = new FormData();
    formData.append(fileName, file);

    // Upload
    const res = await fetchWithAuth(`${BASE_URL}/profile/file`, {
      method: "POST",
      body: formData,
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

    console.log("player profile data", data)

    const res = await fetchWithAuth(`${BASE_URL}/profile/player`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({ player: data }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to create player profile: ${errorText}`);
    }

    cookieStore.set("profileCompleted", "true", {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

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

    const res = await fetchWithAuth(`${BASE_URL}/profile/club`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({ club: data }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to create club profile: ${errorText}`);
    }

    cookieStore.set("profileCompleted", "true", {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    const json: ClubProfileResponse = await res.json();
    return json;
  } catch (err) {
    console.error("Club profile creation failed:", err);
    throw err;
  }
}

export async function createCoachProfile(
  data: CoachProfileInput
): Promise<CoachProfileResponse> {
  try {
    const cookieStore = await cookies();

    const res = await fetchWithAuth(`${BASE_URL}/profile/coach`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({ coach: data }),
      cache: "no-store",
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Backend error:", errorText);
      throw new Error(`Failed to create coach profile: ${errorText}`);
    }

    cookieStore.set("profileCompleted", "true", {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    const json = await res.json();
    return json;
  } catch (err) {
    console.error("Coach profile creation failed:", err);
    throw err;
  }
}

export async function viewClubProfile(clubId: string) {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/profile/club/${clubId}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      // Important for server actions:
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        success: false,
        status: res.status,
        message: "Failed to fetch club profile",
        data: null,
      };
    }

    const data = await res.json();
    console.log(data, "jaaaaaaaaaaa")

    return {
      success: true,
      status: 200,
      message: data.message || "Club profile fetched successfully",
      data: data.data,
    };
  } catch (error) {
    console.error("Error fetching club profile:", error);

    return {
      success: false,
      status: 500,
      message: "Something went wrong. Please try again.",
      data: null,
    };
  }
}
// export interface ClubProfile {
//   publicId: string;
//   profilePictureUrl: string;
//   clubName: string;
//   state: string;
//   district: string;
//   city: string;
//   pin: number;
//   facilities: string[];
//   location: {
//     type: string;
//     coordinates: [number, number];
//   };
// }

export async function viewPlayerProfile(playerId: string) {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/profile/player/${playerId}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        success: false,
        status: res.status,
        message: "Failed to fetch player profile",
        data: null,
      };
    }

    const data = await res.json();

    return {
      success: true,
      status: 200,
      message: data.message || "Player profile fetched successfully",
      data: data.player,
    };
  } catch (error) {
    console.error("Error fetching player profile:", error);

    return {
      success: false,
      status: 500,
      message: "Something went wrong. Please try again.",
      data: null,
    };
  }
}
// export interface PlayerProfile {
//   publicId: string;
//   profilePictureUrl: string;
//   fullName: string;
//   age: number;
//   dateOfBirth: string;
//   gender: string;
//   position: string;
//   footDominance: string;
//   bodyType: string;
//   height: number;
//   clubId: string;
// }

export async function viewCoachProfile(coachId: string) {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/profile/coach/${coachId}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        success: false,
        status: res.status,
        message: "Failed to fetch coach profile",
        data: null,
      };
    }

    const data = await res.json();

    return {
      success: true,
      status: 200,
      message: data.message || "Coach profile fetched successfully",
      data: data.coach,
    };
  } catch (error) {
    console.error("Error fetching coach profile:", error);

    return {
      success: false,
      status: 500,
      message: "Something went wrong. Please try again.",
      data: null,
    };
  }
}
