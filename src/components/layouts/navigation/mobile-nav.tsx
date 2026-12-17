"use client";

import { useTranslations } from "next-intl";

import { MOBILE_NAV, isActive } from "@/config/navigation.config";
import { Link } from "@/i18n/navigation";

import { Icon } from "@/components/ui/icon";
import { bottomNavItemVariants } from "./nav-styles";

interface MobileNavProps {
  pathname: string;
  onMore: () => void;
}

export function MobileNav({ pathname, onMore }: MobileNavProps) {
  const t = useTranslations("navigation");

  return (
    <nav
      aria-label={t("sidebar.quickNavigation")}
      className={[
        "fixed inset-x-0 bottom-0 z-50 hidden grid-cols-5",
        "border-sidebar-muted-foreground/25 border-t",
        "bg-sidebar-deep/94 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom,0px))]",
        "pl-[max(8px,env(safe-area-inset-left,0px))]",
        "pr-[max(8px,env(safe-area-inset-right,0px))]",
        "backdrop-blur-md",
        "max-shell:grid",
      ].join(" ")}
    >
      {MOBILE_NAV.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={bottomNavItemVariants({
            active: isActive(pathname, item),
          })}
        >
          <Icon name={item.icon} />
          <span>{t(`mobile.${item.labelKey}`)}</span>
        </Link>
      ))}

      <button type="button" className={bottomNavItemVariants()} onClick={onMore} aria-label={t("mobile.more")}>
        <Icon name="menu" />
        <span>{t("mobile.more")}</span>
      </button>
    </nav>
  );
}
