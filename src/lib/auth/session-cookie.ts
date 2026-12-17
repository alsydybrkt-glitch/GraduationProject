import type { CurrentUser } from "@/features/auth/types/auth.types";

/** Development-only session cookie (see app/api/dev-auth). The real app uses httpOnly access/refresh tokens from NestJS. */
export const SESSION_COOKIE = "isc_session";

export function encodeSession(user: CurrentUser): string {
  return btoa(unescape(encodeURIComponent(JSON.stringify(user))))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function readSessionCookie(value: string | undefined): CurrentUser | null {
  if (!value) return null;
  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/");
    const parsed: unknown = JSON.parse(decodeURIComponent(escape(atob(padded))));
    if (typeof parsed !== "object" || parsed === null) return null;
    const user = parsed as Partial<CurrentUser>;
    if (typeof user.id !== "string" || typeof user.email !== "string" || typeof user.name !== "string") return null;
    if (user.role !== "user" && user.role !== "admin") return null;
    return { id: user.id, name: user.name, email: user.email, role: user.role, permissions: Array.isArray(user.permissions) ? user.permissions : [] };
  } catch {
    return null;
  }
}
