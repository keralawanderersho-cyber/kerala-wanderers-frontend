import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtDecode } from "jwt-decode";

type UserRole = "player" | "coach" | "club";

export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;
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
    // If logged-in user tries to access a public page like /signin → redirect to registration
    if (accessToken) {
      return NextResponse.redirect(new URL("/registration", request.url));
    }
    return NextResponse.next();
  }

  // ------------ 2. PROTECTED PAGES REQUIRE TOKEN ------------
  const isProtected = protectedPages.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected && !accessToken) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  // 3. If token exists, decode it so we can forward the role
  if (accessToken) {
    let decoded: any = null;

    try {
      decoded = jwtDecode(accessToken);
    } catch (err) {
      console.error("Invalid Token");
      return NextResponse.redirect(new URL("/signin", request.url));
    }

    const userRole = decoded?.role as UserRole | undefined;

    // ------------ 4. ROLE-BASED ACCESS CHECK ------------
    let allowedRoutes: string[] = [];

    if (userRole && ROLE_ACCESS[userRole]) {
      allowedRoutes = ROLE_ACCESS[userRole];
    }

    const isAllowed = allowedRoutes.some((route) => pathname.startsWith(route));

    if (!isAllowed) {
      // User is authenticated but not allowed → block or redirect
      return NextResponse.redirect(new URL("/registration", request.url));
    }

    // ------------ 5. FORWARD ROLE TO PAGE ------------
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
    "/home"
  ],
};
