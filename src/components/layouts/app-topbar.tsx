"use client";

import { useTranslations } from "next-intl";

import { resolvePageMeta } from "@/config/navigation.config";
import { NotificationsMenu } from "@/components/layouts/navigation/notifications-menu";
import { UserMenu } from "@/components/layouts/navigation/user-menu";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { SearchInput } from "@/components/ui/search-input";
import type { CurrentUser } from "@/features/auth/types/auth.types";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { PageHeader } from "./page-header";

interface AppTopbarProps {
  user: CurrentUser;
  onOpenMenu: () => void;
}

export function AppTopbar({ user, onOpenMenu }: AppTopbarProps) {
  const t = useTranslations("navigation");

  const pathname = usePathname();
  const meta = resolvePageMeta(pathname);

  const isDashboard = pathname === "/dashboard";

  return (
    <header
      className={cn(
        "top relative z-30 flex min-w-0 items-center justify-between gap-3",

        "max-shell:sticky max-shell:top-[env(safe-area-inset-top,0px)]",
        "max-shell:z-30 max-shell:-mx-[max(var(--gut),env(safe-area-inset-right,0px))]",
        "max-shell:-mt-4 max-shell:border-b max-shell:border-border",
        "max-shell:bg-background/92 max-shell:px-(--gut)",
        "max-shell:py-3 max-shell:backdrop-blur-[10px]",

        "max-sm:-mt-2.5 max-sm:gap-2 max-sm:py-2",
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <IconButton className="menu-btn max-shell:grid hidden shrink-0" onClick={onOpenMenu} aria-label={t("sidebar.openMenu")}>
          <Icon name="menu" />
        </IconButton>
        <PageHeader title={t(`pages.${meta.key}.title`)} icon={meta.icon} />
      </div>

      <div className={cn("top-r flex shrink-0 items-center gap-2.5", "max-sm:gap-1.5")}>
        {isDashboard && (
          <SearchInput
            wrapperClassName="searchbox h-auto w-[300px] bg-surface py-2.5 max-shell:hidden"
            placeholder={t("topbar.searchPlaceholder")}
            aria-label={t("topbar.search")}
            shortcut={<kbd>{t("topbar.shortcut")}</kbd>}
          />
        )}

        <div className="flex shrink-0 items-center gap-2 max-sm:gap-1">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>

        <div className="anchor relative shrink-0">
          <NotificationsMenu />
        </div>

        <div className="anchor relative shrink-0">
          <UserMenu user={user} showAdminLink />
        </div>
      </div>
    </header>
  );
}
