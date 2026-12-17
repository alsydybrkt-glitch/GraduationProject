import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getLocale } from "next-intl/server";

import { getPathname } from "@/i18n/navigation";
import type { CurrentUser } from "@/features/auth/types/auth.types";

import { SESSION_COOKIE, readSessionCookie } from "./session-cookie";

/**
 * Server-side session access for layouts, pages and route handlers.
 * Today it reads the development cookie. When NestJS is connected, replace the body with a call to
 * GET /auth/me forwarding the access-token cookie. Callers do not change.
 */
export async function getSession(): Promise<CurrentUser | null> {
  const store = await cookies();
  return readSessionCookie(store.get(SESSION_COOKIE)?.value);
}

export async function requireSession(nextPath?: string): Promise<CurrentUser> {
  const user = await getSession();
  if (!user) {
    const locale = await getLocale();
    const login = getPathname({ href: "/login", locale });
    redirect(nextPath ? `${login}?next=${encodeURIComponent(nextPath)}` : login);
  }
  return user;
}

export function isAdmin(user: CurrentUser | null): boolean {
  return user?.role === "admin" && user.permissions.includes("admin:access");
}
