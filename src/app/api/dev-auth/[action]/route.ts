import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

import type { CurrentUser, UserRole } from "@/features/auth/types/auth.types";
import { SESSION_COOKIE, encodeSession, readSessionCookie } from "@/lib/auth/session-cookie";

const DEMO_USER: CurrentUser = { id: "usr_demo", name: "Ahmed Hassan", email: "ahmed.hassan@email.com", role: "user", permissions: [] };
const ADMIN_PERMISSIONS = ["admin:access"];

function withRole(user: CurrentUser, role: UserRole): CurrentUser {
  return { ...user, role, permissions: role === "admin" ? ADMIN_PERMISSIONS : [] };
}

async function setSession(user: CurrentUser, remember: boolean) {
  const store = await cookies();
  store.set(SESSION_COOKIE, encodeSession(user), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: remember ? 60 * 60 * 24 * 30 : undefined,
  });
}

export async function POST(request: NextRequest, ctx: RouteContext<"/api/dev-auth/[action]">) {
  const { action } = await ctx.params;
  const body: Record<string, unknown> = await request.json().catch(() => ({}));
  const store = await cookies();

  switch (action) {
    case "login": {
      const email = typeof body.email === "string" && body.email ? body.email : DEMO_USER.email;
      const user = { ...DEMO_USER, email };
      await setSession(user, body.remember === true);
      return Response.json({ user, expiresAt: new Date(Date.now() + 3600_000).toISOString() });
    }
    case "register": {
      const user: CurrentUser = {
        ...DEMO_USER,
        id: "usr_new",
        name: typeof body.fullName === "string" ? body.fullName : DEMO_USER.name,
        email: typeof body.email === "string" ? body.email : DEMO_USER.email,
      };
      await setSession(user, false);
      return Response.json({ user, expiresAt: new Date(Date.now() + 3600_000).toISOString() });
    }
    case "logout":
      store.delete(SESSION_COOKIE);
      return new Response(null, { status: 204 });
    case "role": {
      // Prototype feature "Switch to admin". Real roles come from the backend.
      const current = readSessionCookie(store.get(SESSION_COOKIE)?.value);
      if (!current) return Response.json({ message: "Unauthorized" }, { status: 401 });
      const next = withRole(current, body.role === "admin" ? "admin" : "user");
      await setSession(next, true);
      return Response.json({ user: next });
    }
    default:
      return Response.json({ message: "Not found" }, { status: 404 });
  }
}

export async function GET(_request: NextRequest, ctx: RouteContext<"/api/dev-auth/[action]">) {
  const { action } = await ctx.params;
  if (action !== "me") return Response.json({ message: "Not found" }, { status: 404 });
  const store = await cookies();
  const user = readSessionCookie(store.get(SESSION_COOKIE)?.value);
  if (!user) return Response.json({ message: "Unauthorized" }, { status: 401 });
  return Response.json(user);
}
