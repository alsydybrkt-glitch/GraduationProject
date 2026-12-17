import { useTranslations } from "next-intl";

import { ADMIN_NAV } from "@/config/navigation.config";

import { NavList } from "./nav-list";
import { navLabelClass } from "./nav-styles";

export function AdminNav({ pathname }: { pathname: string }) {
  const t = useTranslations("navigation");
  return (
    <>
      <div className={navLabelClass}>{t("sections.admin")}</div>
      <NavList items={ADMIN_NAV} pathname={pathname} />
    </>
  );
}
