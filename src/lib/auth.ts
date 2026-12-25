import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { redirect } from "next/navigation";
import { api, ApiError, type User } from "./api";
import { getToken } from "./session";

export const ME_TAG = "me";

/**
 * Data Access Layer: the only place that turns the session cookie into a user.
 * `use cache: private` dedupes the call within a request and lets the client
 * router keep it, so navigating inside /painel doesn't hit the API again.
 * Server Actions that change the user call updateTag(ME_TAG).
 */
export async function getCurrentUser(): Promise<User> {
  "use cache: private";
  cacheTag(ME_TAG);
  cacheLife({ stale: 60 });

  const token = await getToken();
  if (!token) redirect("/entrar");

  let user: User | null = null;
  try {
    user = await api.getMe(token);
  } catch (error) {
    // 401: token invalid/expired; 404: account no longer exists.
    if (!(error instanceof ApiError && (error.status === 401 || error.status === 404))) {
      throw error;
    }
  }
  // Cookies can't be deleted while rendering, so a route handler does it.
  if (!user) redirect("/auth/expirado");
  return user;
}

/** Token for Server Actions; sends the user to login when there is none. */
export async function requireToken(): Promise<string> {
  const token = await getToken();
  if (!token) redirect("/entrar");
  return token;
}
