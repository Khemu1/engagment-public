import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow / and /main
  if (pathname === "/" || pathname === "/main") {
    return NextResponse.next();
  }

  // Allow public files (those with an extension like .png, .svg, .jpg, etc.)
  if (pathname.includes(".")) {
    return NextResponse.next();
  }

  // Redirect everything else to /
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: ["/((?!_next).*)"], // exclude _next internals
};
