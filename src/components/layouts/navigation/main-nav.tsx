import { useTranslations } from "next-intl";

import { MAIN_NAV } from "@/config/navigation.config";

import { NavList } from "./nav-list";
import { navLabelClass } from "./nav-styles";

export function MainNav({ pathname }: { pathname: string }) {
  const t = useTranslations("navigation");
  return (
    <>
      <div className={navLabelClass}>{t("sections.main")}</div>
      <NavList items={MAIN_NAV} pathname={pathname} />
    </>
  );
}
