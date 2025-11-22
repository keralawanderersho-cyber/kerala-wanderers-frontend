// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Example: redirect /test to /signin
  if (pathname === "/test") {
    const url = req.nextUrl.clone();
    url.pathname = "/signin"; // redirect destination
    return NextResponse.redirect(url);
  }

  // Otherwise, let the request continue
  return NextResponse.next();
}

// Apply middleware only to /test route for testing
export const config = {
  matcher: ["/test"],
};
