import "server-only";

/** Base URL of the GoBlues Pool API (server-side only, never sent to the browser). */
const API_URL = (process.env.API_URL ?? "http://localhost:8080/api/v1").replace(/\/+$/, "");

const TIMEOUT_MS = 10_000;

export type User = {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};

export type UpdateUserRequest = {
  name?: string;
  email?: string;
  currentPassword?: string;
  newPassword?: string;
};

/** Error thrown for any non-2xx answer. status 0 means the API could not be reached. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  token?: string;
};

async function request<T>(path: string, { method = "GET", body, token }: RequestOptions = {}) {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new ApiError(0, "api unreachable");
  }

  const json = (await res.json().catch(() => null)) as
    | { data?: T; message?: string }
    | null;

  if (!res.ok) {
    throw new ApiError(res.status, json?.message ?? res.statusText);
  }
  return json?.data as T;
}

export const api = {
  health: () => request<{ status: string }>("/health"),
  login: (body: { email: string; password: string }) =>
    request<AuthResponse>("/auth/login", { method: "POST", body }),
  register: (body: { name: string; email: string; password: string }) =>
    request<AuthResponse>("/auth/register", { method: "POST", body }),
  getMe: (token: string) => request<User>("/users/me", { token }),
  updateMe: (token: string, body: UpdateUserRequest) =>
    request<User>("/users/me", { method: "PUT", body, token }),
  deleteMe: (token: string) => request<null>("/users/me", { method: "DELETE", token }),
};
