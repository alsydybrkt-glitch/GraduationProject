import { useTranslations } from "next-intl";

import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";

import { FullPageState } from "./full-page-state";
import { buttonVariants } from "@/components/ui/button";

export function ForbiddenState() {
  const t = useTranslations("errors.pages.forbidden");
  return (
    <FullPageState
      code="403"
      icon="shield"
      title={t("title")}
      description={t("description")}
      actions={
        <Link className={buttonVariants({ variant: "primary" })} href="/dashboard">
          <Icon name="home" /> {t("toDashboard")}
        </Link>
      }
    />
  );
}
