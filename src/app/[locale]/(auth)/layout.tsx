import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/components/shared/language-switcher";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="auth max-w-page max-shell:grid-cols-[minmax(0,1fr)] mx-auto grid min-h-[calc(100dvh-32px)] grid-cols-[minmax(0,1fr)_minmax(0,520px)] items-center gap-8 max-sm:min-h-[calc(100dvh-20px)] max-sm:gap-0 max-sm:py-1.5">
      <LanguageSwitcher className="absolute end-4 top-4 z-[5]" />
      {children}
    </main>
  );
}
