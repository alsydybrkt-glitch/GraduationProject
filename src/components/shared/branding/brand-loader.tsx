import { useTranslations } from "next-intl";

import { BrandWordmark } from "./logo";
import { LogoMark } from "./logo-mark";

export function BrandLoader() {
  const t = useTranslations("common.states");

  return (
    <div className="grid min-h-[calc(100vh-32px)] place-items-center py-6" role="status" aria-busy="true" aria-label={t("loadingLabel")}>
      <div className="flex flex-col items-center gap-5">
        <div className="border-primary/25 bg-primary/5 relative grid size-20 place-items-center rounded-3xl border shadow-[0_0_70px_-25px_var(--glow)]">
          <LogoMark size={48} animated />

          <span className="border-primary/20 absolute inset-0 animate-ping rounded-3xl border motion-reduce:animate-none" />
        </div>

        <div className="text-center">
          <BrandWordmark />

          <p className="text-muted-foreground mt-2 text-xs">{t("loading")}</p>
        </div>

        <span className="sr-only">{t("loading")}</span>
      </div>
    </div>
  );
}
