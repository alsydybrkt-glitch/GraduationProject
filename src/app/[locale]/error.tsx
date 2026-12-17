"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { FullPageState } from "@/components/shared/feedback/full-page-state";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("errors.pages.serverError");
  const tc = useTranslations("common");
  useEffect(() => {
    // Hook for error reporting (Sentry etc.). The message is never rendered.
    console.error(error);
  }, [error]);

  return (
    <FullPageState
      code="500"
      icon="alert"
      title={t("title")}
      description={t("description")}
      extra={error.digest ? <span className="eid rounded-[8px] border border-border bg-surface-inset px-2.5 py-1 font-mono text-[12.5px] text-muted-foreground">{t("errorId", { id: error.digest })}</span> : null}
      actions={
        <>
          <button type="button" className={buttonVariants({ variant: "primary" })} onClick={reset}>
            <Icon name="refresh" /> {tc("actions.tryAgain")}
          </button>
          <Link className={buttonVariants({ variant: "outline" })} href="/#docs">
            {t("contact")}
          </Link>
        </>
      }
    />
  );
}
