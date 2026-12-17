import { useTranslations } from "next-intl";

import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";

import { FullPageState } from "./full-page-state";
import { buttonVariants } from "@/components/ui/button";

export function SessionExpired() {
  const t = useTranslations("errors.pages.sessionExpired");
  return (
    <FullPageState
      icon="lock"
      title={t("title")}
      description={t("description")}
      actions={
        <Link className={buttonVariants({ variant: "primary" })} href="/login">
          <Icon name="arrowR" /> {t("signIn")}
        </Link>
      }
    />
  );
}
