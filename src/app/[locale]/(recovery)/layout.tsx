import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/components/shared/language-switcher";

import { AuthAside } from "@/features/auth/components/auth-aside";

export default function RecoveryLayout({ children }: { children: ReactNode }) {
  return (
    <main className="auth mx-auto grid min-h-[calc(100vh-32px)] max-w-page grid-cols-[minmax(0,1fr)_minmax(0,520px)] items-center gap-8 max-shell:grid-cols-[minmax(0,1fr)] max-sm:min-h-0 max-sm:gap-0 max-sm:py-1.5">
      <LanguageSwitcher className="absolute end-4 top-4 z-[5]" />
      <AuthAside variant="login" />
      {children}
    </main>
  );
}
