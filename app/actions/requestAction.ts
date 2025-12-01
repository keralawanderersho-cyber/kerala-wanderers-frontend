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

export async function fetchPlayerJoinRequests() {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/request/join/player`, {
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
        message: "Failed to fetch player join requests",
        data: null,
      };
    }

    const data = await res.json();

    return {
      success: data.success ?? true,
      status: 200,
      message: data.message || "Player join requests fetched successfully",
      data: data.requests || [],
      offset: data.offset,
      limit: data.limit,
      hasMore: data.hasMore,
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

export async function fetchCoachJoinRequests() {
  try {
    const res = await fetchWithAuth(`${BASE_URL}/request/join/coach`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    console.log(res, "ressssss/..........");

    if (!res.ok) {
      return {
        success: false,
        status: res.status,
        message: "Failed to fetch coach join requests",
        data: null,
      };
    }

    const data = await res.json();

    return {
      success: data.success ?? true,
      status: 200,
      message: data.message || "Coach join requests fetched successfully",
      data: data.requests || [],
      offset: data.offset,
      limit: data.limit,
      hasMore: data.hasMore,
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
