import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/jwt";

// Reached when the API rejects the stored token (expired, revoked or the
// account no longer exists). Rendering can't delete cookies, so this does.
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/entrar?expirado=1", request.url));
  response.cookies.delete(SESSION_COOKIE);
  return response;
}
