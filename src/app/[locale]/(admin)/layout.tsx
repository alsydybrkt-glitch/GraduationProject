import type { ReactNode } from "react";

import { ForbiddenState } from "@/components/shared/feedback/forbidden-state";
import { AppShell } from "@/components/layouts/app-shell";
import { isAdmin, requireSession } from "@/lib/auth/session";

/**
 * Admin boundary. `proxy.ts` redirects non-admins first; this check runs again on the server
 * so a missing or stale proxy rule can never expose the console.
 */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requireSession();
  const admin = isAdmin(user);
  return (
    <AppShell user={user} showAdmin={admin}>
      {admin ? children : <ForbiddenState />}
    </AppShell>
  );
}
