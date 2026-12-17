"use client";

import { useTranslations } from "next-intl";

import { Icon } from "@/components/ui/icon";
import { useMaintenance } from "@/features/admin/hooks/use-maintenance";
import { usePathname } from "@/i18n/navigation";
import { alertVariants } from "@/components/ui/alert";

/** Persistent notice for every user while maintenance mode is on. Hidden inside the admin console. */
export function MaintenanceBanner() {
  const t = useTranslations("navigation.maintenance");
  const pathname = usePathname();
  const on = useMaintenance();
  if (!on || pathname.startsWith("/admin")) return null;
  return (
    <div className={alertVariants()} role="status">
      <Icon name="info" />
      <span>{t("banner")}</span>
    </div>
  );
}
