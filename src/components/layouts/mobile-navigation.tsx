"use client";

import { MobileNav } from "@/components/layouts/navigation/mobile-nav";

export function MobileNavigation({ pathname, onOpenMenu, onClose }: { pathname: string; onOpenMenu: () => void; onClose: () => void }) {
  return (
    <>
      <div className="scrim group-data-[open=true]/shell:max-shell:block fixed inset-0 z-35 hidden bg-[rgb(var(--shadow-rgb)/0.6)]" onClick={onClose} aria-hidden="true" />
      <MobileNav pathname={pathname} onMore={onOpenMenu} />
    </>
  );
}
