import "server-only";
import { cookies } from "next/headers";
import { readTokenExp, SESSION_COOKIE } from "./jwt";

export async function getToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

/** Stores the JWT in an httpOnly cookie that expires together with the token. */
export async function setSession(token: string) {
  const exp = readTokenExp(token);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: exp ? new Date(exp * 1000) : undefined,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
