import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("auth_token");

  if (
    req.nextUrl.pathname.startsWith("/dashboard") ||
    req.nextUrl.pathname.startsWith("/api")
  ) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/:path*"],
};
