import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  // Allow all routes - authentication is handled by the API routes
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};