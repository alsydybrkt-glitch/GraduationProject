import { useTranslations } from "next-intl";

import { ACCOUNT_NAV } from "@/config/navigation.config";

import { NavList } from "./nav-list";
import { navLabelClass } from "./nav-styles";

export function AccountNav({ pathname }: { pathname: string }) {
  const t = useTranslations("navigation");
  return (
    <>
      <div className={navLabelClass}>{t("sections.account")}</div>
      <NavList items={ACCOUNT_NAV} pathname={pathname} />
    </>
  );
}
