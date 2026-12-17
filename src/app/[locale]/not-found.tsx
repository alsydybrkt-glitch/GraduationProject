import { useTranslations } from "next-intl";

import { FullPageState } from "@/components/shared/feedback/full-page-state";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("errors.pages.notFound");
  return (
    <FullPageState
      code="404"
      icon="search"
      title={t("title")}
      description={t("description")}
      actions={
        <>
          <Link className={buttonVariants({ variant: "primary" })} href="/dashboard">
            <Icon name="home" /> {t("toDashboard")}
          </Link>
          <Link className={buttonVariants({ variant: "outline" })} href="/scans/history">
            {t("scanHistory")}
          </Link>
        </>
      }
    />
  );
}
