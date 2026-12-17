import { ApiError, codeFromStatus } from "./errors";

/**
 * Thin fetch wrapper for the future NestJS API.
 * - Base URL comes from NEXT_PUBLIC_API_URL.
 * - Sends cookies (httpOnly access/refresh tokens) with every request.
 * - Services call this; components and hooks never call fetch directly.
 */
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

/** Without a configured API the app talks to the development stand-ins under /api/dev-*. */

export const isApiConfigured = BASE_URL.length > 0;

type Query = Record<string, string | number | boolean | undefined>;

interface RequestOptions {
  query?: Query;
  body?: unknown;
  signal?: AbortSignal;
}

function buildUrl(path: string, query?: Query): string {
  const url = new URL(path, BASE_URL || "http://localhost");
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
    }
  }
  return BASE_URL ? url.toString() : `${url.pathname}${url.search}`;
}

async function request<T>(method: string, path: string, { query, body, signal }: RequestOptions = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      credentials: "include",
      signal,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (cause) {
    throw new ApiError("network", 0, "Network request failed", cause);
  }

  if (!response.ok) {
    const detail: unknown = await response.json().catch(() => undefined);
    throw new ApiError(codeFromStatus(response.status), response.status, response.statusText, detail);
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export const apiClient = {
  get: <T>(path: string, options?: RequestOptions) => request<T>("GET", path, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) => request<T>("POST", path, { ...options, body }),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) => request<T>("PATCH", path, { ...options, body }),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) => request<T>("PUT", path, { ...options, body }),
  delete: <T>(path: string, options?: RequestOptions) => request<T>("DELETE", path, options),
};
