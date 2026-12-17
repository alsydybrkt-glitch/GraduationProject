import { hasLocale } from "next-intl";
import createIntlMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";

import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { SESSION_COOKIE, readSessionCookie } from "@/lib/auth/session-cookie";

/**
 * Locale routing first, then optimistic route protection (runs before rendering).
 * Layouts re-check the session on the server, so this is a fast first gate, not the only one.
 * Protection rules are written against the locale-less path, so /en/dashboard and /ar/dashboard are gated identically.
 */
const PROTECTED_PREFIXES = ["/dashboard", "/scans", "/vulnerabilities", "/reports", "/schedules", "/compare", "/profile", "/settings", "/states", "/admin"];

const handleI18nRouting = createIntlMiddleware(routing);

/** Splits "/ar/scans/1" into { locale: "ar", path: "/scans/1" }. Returns null when there is no valid locale prefix. */
function splitLocale(pathname: string): { locale: (typeof routing.locales)[number]; path: string } | null {
  const [, first = "", ...rest] = pathname.split("/");
  if (!hasLocale(routing.locales, first)) return null;
  return { locale: first, path: `/${rest.join("/")}`.replace(/\/$/, "") || "/" };
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const parts = splitLocale(pathname);

  // No/invalid locale prefix: let next-intl redirect to the right /<locale>/... URL. Auth runs on the next hop.
  if (!parts) return handleI18nRouting(request);

  const { locale, path } = parts;
  if (!PROTECTED_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) return handleI18nRouting(request);

  const user = readSessionCookie(request.cookies.get(SESSION_COOKIE)?.value);
  if (!user) {
    const url = new URL(getPathname({ locale, href: "/login" }), request.url);
    // `next` stays locale-less; the localized router adds the locale again after login.
    url.searchParams.set("next", `${path}${search}`);
    return NextResponse.redirect(url);
  }
  if ((path === "/admin" || path.startsWith("/admin/")) && !(user.role === "admin" && user.permissions.includes("admin:access"))) {
    return NextResponse.redirect(new URL(getPathname({ locale, href: "/forbidden" }), request.url));
  }
  return handleI18nRouting(request);
}

export const config = {
  // Skip API routes, Next internals and any path with a file extension (favicon, fonts, images).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
