import { NextResponse, type NextRequest } from "next/server";
import { isTokenExpired, SESSION_COOKIE } from "@/lib/jwt";

// Optimistic check only (reads the cookie, no API call). The real check
// happens in the Data Access Layer (lib/auth.ts) against the Go API.

const AUTH_PAGES = new Set(["/entrar", "/cadastro"]);

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const hasSession = !!token && !isTokenExpired(token);

  if (pathname.startsWith("/painel") && !hasSession) {
    const url = new URL("/entrar", request.url);
    url.searchParams.set("next", pathname + search);
    if (token) url.searchParams.set("expirado", "1");
    const response = NextResponse.redirect(url);
    if (token) response.cookies.delete(SESSION_COOKIE);
    return response;
  }

  if (AUTH_PAGES.has(pathname) && hasSession) {
    return NextResponse.redirect(new URL("/painel", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/painel/:path*", "/entrar", "/cadastro"],
};
