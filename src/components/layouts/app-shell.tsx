"use client";

import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import type { CurrentUser } from "@/features/auth/types/auth.types";

import { AppSidebar } from "./app-sidebar";
import { AppTopbar } from "./app-topbar";
import { ContentContainer } from "./content-container";
import { MobileNavigation } from "./mobile-navigation";
import { PageContainer } from "./page-container";

interface AppShellProps {
  user: CurrentUser;
  showAdmin: boolean;
  banner?: ReactNode;
  children: ReactNode;
}

export function AppShell({ user, showAdmin, banner, children }: AppShellProps) {
  const pathname = usePathname();
  const t = useTranslations("navigation");

  const [openOn, setOpenOn] = useState<string | null>(null);

  const open = openOn === pathname;

  const setOpen = useCallback(
    (value: boolean) => {
      setOpenOn(value ? pathname : null);
    },
    [pathname],
  );

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, setOpen]);

  return (
    <div
      id="shell"
      data-open={open}
      className="shell group/shell max-shell:-mx-4 max-shell:my-0 max-shell:w-[calc(100%+2rem)] max-shell:grid-cols-[minmax(0,1fr)] -m-4 grid min-w-0 grid-cols-[var(--sidebar-width)_minmax(0,1fr)] items-start gap-0 max-sm:-mx-4 max-sm:w-[calc(100%+2rem)]"
    >
      <a
        href="#page"
        className="focus:bg-primary focus:text-primary-foreground sr-only focus:not-sr-only focus:fixed focus:inset-s-3 focus:top-3 focus:z-(--z-toast) focus:rounded-md focus:px-4 focus:py-2 focus:font-semibold"
      >
        {t("skipToContent")}
      </a>

      <AppSidebar pathname={pathname} showAdmin={showAdmin} onClose={() => setOpen(false)} />

      <MobileNavigation pathname={pathname} onOpenMenu={() => setOpen(true)} onClose={() => setOpen(false)} />

      <main className="main max-shell:pb-21 flex min-w-0 flex-col gap-(--page-gap) px-(--gut) py-4 max-sm:py-3">
        <AppTopbar user={user} onOpenMenu={() => setOpen(true)} />

        <ContentContainer>
          <PageContainer>
            {banner}
            {children}
          </PageContainer>
        </ContentContainer>
      </main>
    </div>
  );
}
