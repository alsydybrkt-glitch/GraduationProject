import type { ReactNode } from "react";

import { NetworkError } from "@/components/shared/feedback/network-error";
import { AppShell } from "@/components/layouts/app-shell";
import { MaintenanceBanner } from "@/components/layouts/maintenance-banner";
import { isAdmin, requireSession } from "@/lib/auth/session";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await requireSession();
  return (
    <>
      <NetworkError />
      <AppShell user={user} showAdmin={isAdmin(user)} banner={<MaintenanceBanner />}>
        {children}
      </AppShell>
    </>
  );
}
