"use server";

import { fetchWithAuth } from "@/lib/fetchWithAuth";

const BASE_URL = process.env.BASE_URL;

export async function fetchMyJoinRequests() {
  try {
    const response = await fetchWithAuth(
      `${BASE_URL}/request/join/my-requests`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    console.log(response, "hahahahaha......")

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: "Failed to fetch",
        data: null,
      };
    }

    const data = await response.json();

    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error("Error fetching join requests:", error);
    return {
      success: false,
      message: error,
      data: null,
    };
  }
}

export async function searchClubs(query: string = "", offset = 1, limit = 20) {
  try {
    const url = `${BASE_URL}/profile/club/search?q=${encodeURIComponent(
      query
    )}&offset=${offset}&limit=${limit}`;

    const response = await fetchWithAuth(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    console.log(response, "giiiiiiiiiiiiiii");

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: "Failed to fetch",
        data: null,
      };
    }

    const data = await response.json();

    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error("Error searching clubs:", error);
    return {
      success: false,
      message: String(error),
      data: null,
    };
  }
}

export async function requestToJoinClub(clubId: string) {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/request/join`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ clubId }),
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        success: false,
        status: res.status,
        message: "Failed to send join request",
      };
    }

    const data = await res.json();

    return {
      success: true,
      status: 200,
      message: data.message || "Join request sent successfully",
    };
  } catch (error) {
    console.error("Error sending join request:", error);

    return {
      success: false,
      status: 500,
      message: "Something went wrong. Please try again.",
    };
  }
}

export interface PlayerJoinRequest {
  requestId: string;
  playerId: string;
  fullName: string;
  profilePictureUrl: string | null;
  requestedAt: string; // ISO date
}

export interface PlayerJoinRequestResponse {
  success: boolean;
  status: number;
  message: string;
  data: PlayerJoinRequest[] | null;
  offset?: number;
  limit?: number;
  hasMore?: boolean;
}


export async function fetchPlayerJoinRequests(
  offset: number = 1,
  limit: number = 20
): Promise<PlayerJoinRequestResponse> {
  try {
    // Validate pagination according API docs
    offset = Math.max(1, Number(offset) || 1);
    limit = Math.max(1, Number(limit) || 20);

    const url = `${BASE_URL}/request/join/player?offset=${offset}&limit=${limit}`;

    const res = await fetchWithAuth(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    console.log("Player Join Request Response:", res);

    if (!res.ok) {
      const errorMessage = `Failed to fetch player join requests: ${res.status}`;

      let serverMessage = "";
      try {
        const errData = await res.json();
        serverMessage = errData?.message || "";
      } catch {}

      return {
        success: false,
        status: res.status,
        message: serverMessage || errorMessage,
        data: null,
      };
    }

    // Parse JSON safely
    let data;
    try {
      data = await res.json();
    } catch (err) {
      return {
        success: false,
        status: 500,
        message: "Invalid JSON format received from server",
        data: null,
      };
    }

    return {
      success: data?.success ?? true,
      status: 200,
      message: data?.message || "Player join requests fetched successfully",
      data: data?.requests || [],
      offset: data?.offset ?? offset,
      limit: data?.limit ?? limit,
      hasMore: data?.hasMore ?? false,
    };
  } catch (error) {
    console.error("Error fetching player join requests:", error);

    return {
      success: false,
      status: 500,
      message: "Something went wrong. Please try again.",
      data: null,
    };
  }
}



export interface CoachJoinRequest {
  requestId: string;
  coachId: string;
  fullName: string;
  profilePictureUrl: string | null;
  requestedAt: string; // ISO date string
}

export interface CoachJoinRequestResponse {
  success: boolean;
  status: number;
  message: string;
  data: CoachJoinRequest[] | null;
  offset?: number;
  limit?: number;
  hasMore?: boolean;
}

export async function fetchCoachJoinRequests(
  offset: number = 1,
  limit: number = 20
): Promise<CoachJoinRequestResponse> {
  try {
    // Enforce API rules: offset >= 1, limit >= 1
    offset = Math.max(1, Number(offset) || 1);
    limit = Math.max(1, Number(limit) || 20);

    const url = `${BASE_URL}/request/join/coach?offset=${offset}&limit=${limit}`;

    const res = await fetchWithAuth(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    console.log("Coach Join Request Response:", res);

    // If server returns 4xx or 5xx
    if (!res.ok) {
      let serverMessage = "";

      // Try to read backend error message safely
      try {
        const errData = await res.json();
        serverMessage = errData?.message || "";
      } catch {}

      return {
        success: false,
        status: res.status,
        message:
          serverMessage ||
          `Failed to fetch coach join requests (status ${res.status})`,
        data: null,
      };
    }

    // Parse JSON safely
    let data;
    try {
      data = await res.json();
    } catch {
      return {
        success: false,
        status: 500,
        message: "Invalid JSON format received from server",
        data: null,
      };
    }

    return {
      success: data?.success ?? true,
      status: 200,
      message: data?.message || "Coach join requests fetched successfully",
      data: data?.requests || [],
      offset: data?.offset ?? offset,
      limit: data?.limit ?? limit,
      hasMore: data?.hasMore ?? false,
    };
  } catch (error) {
    console.error("Error fetching coach join requests:", error);

    return {
      success: false,
      status: 500,
      message: "Something went wrong. Please try again.",
      data: null,
    };
  }
}

