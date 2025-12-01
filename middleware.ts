import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtDecode } from "jwt-decode";

type UserRole = "player" | "coach" | "club";

export type JwtPayload = {
  userId: string;
  email: string;
  role: string;
};

export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;
  const profileCompleted = request.cookies.get("profileCompleted")?.value;
  const { pathname } = request.nextUrl;

  const publicPages = ["/", "/signin", "/signup", "/onboarding", "/role", "/forgot-password", "/new-password", "/otp"];
  const protectedPages = ["/registration", "/home"];

  const ROLE_ACCESS = {
    player: ["/registration", "/home"],
    coach: ["/registration", "/home"],
    club: ["/registration", "/home"],
  };

  // ------------ 1. PUBLIC PAGES ------------
  if (publicPages.includes(pathname)) {
    if (accessToken) {
      // If token exists, but profile is NOT completed → redirect to registration
      if (profileCompleted === "false" || profileCompleted === undefined) {
        return NextResponse.redirect(new URL("/registration", request.url));
      }

      // If profile is completed → go to home
      return NextResponse.redirect(new URL("/home", request.url));
    }

    return NextResponse.next();
  }

  // ------------ 2. PROTECTED PAGES NEED TOKEN ------------
  const isProtected = protectedPages.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected && !accessToken) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  // ⭐ ------------ 3. PROFILE COMPLETION CHECK ------------
  if (accessToken) {
    // If user goes to ANY protected route except /registration
    const isOnRegistration = pathname.startsWith("/registration");

    if ((profileCompleted === "false" || profileCompleted === undefined) && !isOnRegistration) {
      return NextResponse.redirect(new URL("/registration", request.url));
    }

    if (profileCompleted === "true" && pathname.startsWith("/registration")) {
      // Prevent completed users from going back to registration
      return NextResponse.redirect(new URL("/home", request.url));
    }
  }

  // ------------ 4. DECODE TOKEN FOR ROLE CHECK ------------
  if (accessToken) {
    let decoded: JwtPayload | null = null;

    try {
      decoded = jwtDecode(accessToken);
    } catch {
      return NextResponse.redirect(new URL("/signin", request.url));
    }

    const userRole = decoded?.role as UserRole | undefined;

    const allowedRoutes = userRole ? ROLE_ACCESS[userRole] : [];

    const isAllowed = allowedRoutes.some((route) => pathname.startsWith(route));
    if (!isAllowed) {
      return NextResponse.redirect(new URL("/registration", request.url));
    }

    const response = NextResponse.next();
    response.headers.set("x-user-role", userRole ?? "");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/signin",
    "/signup",
    "/onboarding",
    "/role",
    "/registration",
    "/forgot-password",
    "/new-password",
    "/otp",
    "/home/:path*"
  ],
};
