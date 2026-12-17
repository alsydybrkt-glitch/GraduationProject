import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { Icon } from "@/components/ui/icon";
import { navItemVariants } from "./nav-styles";
import { isActive, type NavItem } from "@/config/navigation.config";

export function NavList({ items, pathname }: { items: readonly NavItem[]; pathname: string }) {
  const t = useTranslations("navigation.items");
  return (
    <>
      {items.map((item) => {
        const active = isActive(pathname, item);
        return (
          <Link key={item.href} className={navItemVariants({ active })} href={item.href} aria-current={active ? "page" : undefined}>
            <Icon name={item.icon} />
            {t(item.labelKey)}
          </Link>
        );
      })}
    </>
  );
}
