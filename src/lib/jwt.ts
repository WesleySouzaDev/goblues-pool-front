// Pure helpers (no Node APIs) so they also run in proxy.ts.
// The payload is only *read* here, never trusted: the Go API is the one that
// verifies the signature on every request.

export const SESSION_COOKIE = "gb_session";

/** Returns the `exp` claim (seconds since epoch) or null if unreadable. */
export function readTokenExp(token: string): number | null {
  const payload = token.split(".")[1];
  if (!payload) return null;
  try {
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")));
    return typeof json.exp === "number" ? json.exp : null;
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string, nowMs = Date.now()): boolean {
  const exp = readTokenExp(token);
  return exp === null || exp * 1000 <= nowMs;
}
